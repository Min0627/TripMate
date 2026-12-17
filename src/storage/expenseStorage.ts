// Saves and loads expenses on the phone. Same idea as itineraryStorage.ts.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Expense, ExpenseCategory } from '../types/trip';

const EXPENSES_KEY = 'tripmate:expenses:v1';
const CATEGORIES: ExpenseCategory[] = ['transport', 'stay', 'food', 'activity', 'other'];

// Checks that something loaded from storage really looks like an expense, so one damaged
// entry can't crash the app or poison the totals.
function toExpense(value: unknown): Expense | null {
  if (typeof value !== 'object' || value === null) return null;
  const v = value as Record<string, unknown>;
  if (typeof v.id !== 'string' || typeof v.tripId !== 'string') return null;
  if (typeof v.amount !== 'number' || !Number.isFinite(v.amount)) return null;
  return {
    id: v.id,
    tripId: v.tripId,
    title: typeof v.title === 'string' ? v.title : '',
    amount: v.amount,
    category: CATEGORIES.includes(v.category as ExpenseCategory) ? (v.category as ExpenseCategory) : 'other',
    dayNumber: typeof v.dayNumber === 'number' && v.dayNumber >= 0 ? v.dayNumber : 0,
  };
}

// Returns the saved expenses, an empty list on first launch,
// or null if reading failed (so the caller knows NOT to overwrite saved data).
export async function loadExpenses(): Promise<Expense[] | null> {
  try {
    const json = await AsyncStorage.getItem(EXPENSES_KEY);
    if (json === null) return [];
    const data: unknown = JSON.parse(json);
    if (!Array.isArray(data)) return [];
    return data.map(toExpense).filter((expense): expense is Expense => expense !== null);
  } catch (error) {
    console.warn('Could not load expenses:', error);
    return null;
  }
}

export async function saveExpenses(expenses: Expense[]): Promise<void> {
  try {
    await AsyncStorage.setItem(EXPENSES_KEY, JSON.stringify(expenses));
  } catch (error) {
    console.warn('Could not save expenses:', error);
  }
}
