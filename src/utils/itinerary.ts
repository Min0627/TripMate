// Helpers for itinerary plans. No UI code here, so they are easy to test.

import { ItineraryItem, Trip } from '../types/trip';
import { addDays, daysUntil, parseDateString, tripLengthInDays } from './dates';

// Turns what someone typed into a clean 24-hour time.
//   "9:30" -> "09:30",  "930" -> "09:30",  "18.05" -> "18:05",  "" -> ""
// Returns null if it is not a real time (like "25:00" or "abc").
export function normalizeTime(text: string): string | null {
  const cleaned = text.trim();
  if (cleaned === '') return '';
  const match = /^(\d{1,2})[:.]?(\d{2})$/.exec(cleaned);
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours > 23 || minutes > 59) return null;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

// The plans for one day of one trip, earliest first. Plans with no time go on top
// (an empty "" sorts before "09:00"), like an "any time today" list.
export function getItemsForDay(items: ItineraryItem[], tripId: string, dayNumber: number): ItineraryItem[] {
  return items
    .filter((item) => item.tripId === tripId && item.dayNumber === dayNumber)
    .sort((a, b) => a.time.localeCompare(b.time));
}

// How many day tabs to show. Normally the trip length, but if you shortened the trip after
// adding plans, we keep showing the later days so those plans never silently disappear.
export function getDayCount(trip: Trip, items: ItineraryItem[]): number {
  const tripLength = tripLengthInDays(trip.startDate, trip.endDate);
  const lastPlannedDay = items
    .filter((item) => item.tripId === trip.id)
    .reduce((max, item) => Math.max(max, item.dayNumber), 0);
  return Math.max(tripLength, lastPlannedDay);
}

// The calendar date of "Day 3" of a trip.
export function getDayDate(trip: Trip, dayNumber: number): Date {
  return addDays(parseDateString(trip.startDate), dayNumber - 1);
}

// Which day to open first: today's day during the trip, otherwise Day 1.
export function getCurrentDayNumber(trip: Trip, today: Date = new Date()): number {
  const dayNumber = daysUntil(today, parseDateString(trip.startDate)) + 1;
  const tripLength = tripLengthInDays(trip.startDate, trip.endDate);
  return dayNumber >= 1 && dayNumber <= tripLength ? dayNumber : 1;
}
