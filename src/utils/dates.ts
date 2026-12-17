// Small, reusable date helpers. Kept separate from UI code so they are easy to test.

import { DateString } from '../types/trip';

const MS_PER_DAY = 24 * 60 * 60 * 1000;

export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

// Removes the time part, so "today at 11pm" and "today at 1am" count as the same day.
function startOfDay(date: Date): Date {
  const result = new Date(date);
  result.setHours(0, 0, 0, 0);
  return result;
}

// Date -> "YYYY-MM-DD", using the phone's local calendar day.
export function toDateString(date: Date): DateString {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// "YYYY-MM-DD" -> Date at local midnight.
// We don't use new Date("2027-03-15"): JavaScript reads that as UTC time,
// which can shift it to the previous day in some time zones.
export function parseDateString(value: DateString): Date {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
}

// Whole days from `from` until `target`. Negative if the target is in the past.
export function daysUntil(target: Date, from: Date = new Date()): number {
  const diff = startOfDay(target).getTime() - startOfDay(from).getTime();
  return Math.round(diff / MS_PER_DAY);
}

// Counts both the first and last day: 15th to 17th = 3 days.
export function tripLengthInDays(start: DateString, end: DateString): number {
  return daysUntil(parseDateString(end), parseDateString(start)) + 1;
}

export function formatShortDate(date: Date): string {
  return date.toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
}

export function formatLongDate(date: Date): string {
  return date.toLocaleDateString(undefined, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function getGreeting(now: Date = new Date()): string {
  const hour = now.getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}
