// The "shapes" of TripMate's data.
// TypeScript uses these to catch mistakes, like a missing field or a typo.

export type ExpenseCategory = 'transport' | 'stay' | 'food' | 'activity' | 'other';

export interface Trip {
  id: string;
  name: string;
  destination: string;
  emoji: string;
  startDate: Date;
  endDate: Date;
  budget: number;
  currency: string; // ISO currency code, e.g. "MYR", "JPY"
}

export interface Expense {
  id: string;
  tripId: string;
  title: string;
  amount: number; // in the trip's currency (for now)
  category: ExpenseCategory;
}

export interface ItineraryItem {
  id: string;
  tripId: string;
  dayNumber: number; // 1 = first day of the trip
  time: string; // 24-hour time, e.g. "09:30"
  title: string;
  location: string;
}
