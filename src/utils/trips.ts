// Helpers for working with lists of trips. No UI code here.

import { Trip } from '../types/trip';
import { daysUntil, parseDateString } from './dates';

export type TripStatus = 'upcoming' | 'ongoing' | 'past';

export function getTripStatus(trip: Trip, today: Date = new Date()): TripStatus {
  if (daysUntil(parseDateString(trip.startDate), today) > 0) return 'upcoming';
  if (daysUntil(parseDateString(trip.endDate), today) >= 0) return 'ongoing';
  return 'past';
}

// A short, friendly status for trip lists.
export function getStatusLabel(trip: Trip): string {
  const status = getTripStatus(trip);
  if (status === 'ongoing') return 'Happening now';
  if (status === 'past') return 'Completed';
  const days = daysUntil(parseDateString(trip.startDate));
  return days === 1 ? 'Tomorrow' : `In ${days} days`;
}

// Soonest first. "YYYY-MM-DD" text sorts in date order, so a text comparison works.
export function sortByStartDate(trips: Trip[]): Trip[] {
  return [...trips].sort((a, b) => a.startDate.localeCompare(b.startDate));
}

// The trip to show on the dashboard: one happening now, otherwise the soonest upcoming one.
export function getFeaturedTrip(trips: Trip[]): Trip | undefined {
  const sorted = sortByStartDate(trips);
  return (
    sorted.find((trip) => getTripStatus(trip) === 'ongoing') ??
    sorted.find((trip) => getTripStatus(trip) === 'upcoming')
  );
}

// A unique-enough id for data that only lives on one phone.
export function createId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
