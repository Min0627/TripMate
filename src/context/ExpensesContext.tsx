// Shares all expenses with every screen, and saves changes automatically.
// Screens call useExpenses() instead of talking to storage directly.

import { createContext, ReactNode, useContext, useEffect, useRef, useState } from 'react';
import { Alert } from 'react-native';
import { loadExpenses, saveExpenses } from '../storage/expenseStorage';
import { Expense, ExpenseInput } from '../types/trip';
import { createId } from '../utils/trips';

interface ExpensesContextValue {
  expenses: Expense[];
  isLoading: boolean;
  addExpense: (input: ExpenseInput) => void;
  updateExpense: (id: string, input: ExpenseInput) => void;
  deleteExpense: (id: string) => void;
  deleteExpensesForTrip: (tripId: string) => void; // used when a whole trip is deleted
  getExpenseById: (id: string) => Expense | undefined;
}

const ExpensesContext = createContext<ExpensesContextValue | null>(null);

export function ExpensesProvider({ children }: { children: ReactNode }) {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Saving stays OFF until a successful load, so the empty starting list
  // can never overwrite expenses that are already saved on the phone.
  const canSave = useRef(false);

  useEffect(() => {
    loadExpenses().then((saved) => {
      if (saved === null) {
        Alert.alert(
          'Could not load your expenses',
          'Close and reopen TripMate to try again. New changes won’t be saved until then.',
        );
      } else {
        setExpenses(saved);
        canSave.current = true;
      }
      setIsLoading(false);
    });
  }, []);

  useEffect(() => {
    if (canSave.current) {
      saveExpenses(expenses);
    }
  }, [expenses]);

  const addExpense = (input: ExpenseInput) => {
    setExpenses((current) => [...current, { ...input, id: createId() }]);
  };

  const updateExpense = (id: string, input: ExpenseInput) => {
    setExpenses((current) => current.map((expense) => (expense.id === id ? { ...expense, ...input } : expense)));
  };

  const deleteExpense = (id: string) => {
    setExpenses((current) => current.filter((expense) => expense.id !== id));
  };

  const deleteExpensesForTrip = (tripId: string) => {
    setExpenses((current) => current.filter((expense) => expense.tripId !== tripId));
  };

  const getExpenseById = (id: string) => expenses.find((expense) => expense.id === id);

  return (
    <ExpensesContext.Provider
      value={{ expenses, isLoading, addExpense, updateExpense, deleteExpense, deleteExpensesForTrip, getExpenseById }}
    >
      {children}
    </ExpensesContext.Provider>
  );
}

// The hook screens use: const { expenses, addExpense } = useExpenses();
export function useExpenses(): ExpensesContextValue {
  const context = useContext(ExpensesContext);
  if (!context) {
    throw new Error('useExpenses must be used inside <ExpensesProvider>.');
  }
  return context;
}
