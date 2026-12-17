// Helpers for budgets and expenses. No UI code here, so they are easy to test.

import { Expense, ExpenseCategory, Trip } from '../types/trip';
import { daysUntil, parseDateString, tripLengthInDays } from './dates';
import { getTripStatus } from './trips';
import { getCurrentDayNumber } from './itinerary';

export const EXPENSE_CATEGORIES: { id: ExpenseCategory; label: string; emoji: string }[] = [
  { id: 'food', label: 'Food', emoji: '🍜' },
  { id: 'transport', label: 'Transport', emoji: '🚆' },
  { id: 'stay', label: 'Stay', emoji: '🏨' },
  { id: 'activity', label: 'Activities', emoji: '🎟️' },
  { id: 'other', label: 'Other', emoji: '🧾' },
];

export function getCategory(id: ExpenseCategory) {
  return EXPENSE_CATEGORIES.find((category) => category.id === id) ?? EXPENSE_CATEGORIES[4];
}

export function getExpensesForTrip(expenses: Expense[], tripId: string): Expense[] {
  return expenses.filter((expense) => expense.tripId === tripId);
}

export function totalSpent(expenses: Expense[]): number {
  // Round to cents so 0.1 + 0.2 never shows up as 0.30000000000000004.
  return Math.round(expenses.reduce((total, expense) => total + expense.amount, 0) * 100) / 100;
}

// How much went to each category. Only categories with spending are included.
export function spentByCategory(expenses: Expense[]): { id: ExpenseCategory; total: number }[] {
  return EXPENSE_CATEGORIES.map((category) => ({
    id: category.id,
    total: totalSpent(expenses.filter((expense) => expense.category === category.id)),
  })).filter((entry) => entry.total > 0);
}

// Groups expenses by day: "before trip" (0) first, then Day 1, Day 2, ...
// Inside a day, the newest expense is first.
export function groupByDay(expenses: Expense[]): { dayNumber: number; expenses: Expense[]; total: number }[] {
  const days = [...new Set(expenses.map((expense) => expense.dayNumber))].sort((a, b) => a - b);
  return days.map((dayNumber) => {
    const dayExpenses = expenses.filter((expense) => expense.dayNumber === dayNumber).reverse();
    return { dayNumber, expenses: dayExpenses, total: totalSpent(dayExpenses) };
  });
}

// Turns what someone typed into an amount. Returns null if it isn't a usable amount.
//   "1,250.50" -> 1250.5     "12" -> 12      "0" -> null     "abc" -> null
export function parseAmount(text: string): number | null {
  const cleaned = text.replace(/,/g, '').trim();
  if (cleaned === '' || !/^\d*\.?\d{0,2}$/.test(cleaned)) return null;
  const value = Number(cleaned);
  if (!Number.isFinite(value) || value <= 0 || value > 1_000_000_000) return null;
  return value;
}

// Which day a new expense should default to: before the trip while it is still upcoming,
// today's day while it's happening, and the last day once it is over.
export function getDefaultExpenseDay(trip: Trip, today: Date = new Date()): number {
  const status = getTripStatus(trip, today);
  if (status === 'upcoming') return 0;
  if (status === 'ongoing') return getCurrentDayNumber(trip, today);
  return tripLengthInDays(trip.startDate, trip.endDate);
}

// How many days of the trip are still ahead (counting today while it's happening).
export function getDaysLeft(trip: Trip, today: Date = new Date()): number {
  const status = getTripStatus(trip, today);
  if (status === 'past') return 0;
  if (status === 'upcoming') return tripLengthInDays(trip.startDate, trip.endDate);
  return daysUntil(parseDateString(trip.endDate), today) + 1;
}

export function getDayLabel(dayNumber: number): string {
  return dayNumber === 0 ? 'Before the trip' : `Day ${dayNumber}`;
}
