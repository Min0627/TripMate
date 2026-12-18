// The "shapes" of TripMate's data.
// TypeScript uses these to catch mistakes, like a missing field or a typo.

// A calendar date without a time, written as "YYYY-MM-DD" (e.g. "2027-03-15").
// Dates are stored as text because phone storage can only save text, not Date objects.
export type DateString = string;

export type ExpenseCategory = 'transport' | 'stay' | 'food' | 'activity' | 'other';

export interface Trip {
  id: string;
  name: string;
  destination: string;
  emoji: string;
  startDate: DateString;
  endDate: DateString;
  budget: number;
  currency: string; // ISO currency code, e.g. "MYR", "JPY"
  createdAt: string; // full timestamp of when the trip was created
}

// What the user fills in on the trip form. The app adds `id` and `createdAt` itself.
export type TripInput = Omit<Trip, 'id' | 'createdAt'>;

// Set when an expense was paid in another currency. `amount` on the expense is always in the
// trip's currency, so totals and the budget keep working. This keeps what you actually paid.
export interface ForeignAmount {
  amount: number; // what you paid, in `currency`
  currency: string; // e.g. "JPY"
  rate: number; // how many trip-currency units one unit of `currency` is worth
}

export interface Expense {
  id: string;
  tripId: string;
  title: string; // what it was for. Can be empty: then we show the category name
  amount: number; // in the trip's currency (for now)
  category: ExpenseCategory;
  dayNumber: number; // which day it was spent. 0 = before the trip (flights, hotel bookings)
  foreign?: ForeignAmount; // only when paid in another currency
}

// What the user fills in on the expense form. The app adds `id` itself.
export type ExpenseInput = Omit<Expense, 'id'>;

export interface ItineraryItem {
  id: string;
  tripId: string;
  dayNumber: number; // 1 = first day of the trip
  time: string; // 24-hour time, e.g. "09:30"
  title: string;
  location: string;
  note: string; // optional extra detail ("" when empty)
}

// What the user fills in on the plan form. The app adds `id` itself.
export type ItineraryItemInput = Omit<ItineraryItem, 'id'>;

export type ReminderKind = 'flight' | 'train' | 'stay' | 'other';

export interface Reminder {
  id: string;
  tripId: string;
  kind: ReminderKind;
  title: string; // can be empty: then we show the kind's name
  dayNumber: number; // 1 = first day of the trip. 0 = the day BEFORE the trip starts
  time: string; // 24-hour time of the event, e.g. "09:30"
  alertBeforeMinutes: number; // 0 = alert at the event time
  notificationId: string | null; // the phone's id for the scheduled alert, so we can cancel it
}

// What the user fills in on the reminder form. The app fills in the rest.
export type ReminderInput = Omit<Reminder, 'id' | 'notificationId'>;

export interface PackingItem {
  id: string;
  tripId: string;
  name: string;
  packed: boolean;
}
