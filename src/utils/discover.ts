// Turns a Discover idea into a real trip and itinerary. No UI code here.

import { Destination } from '../data/destinations';
import { ItineraryItemInput, TripInput } from '../types/trip';
import { addDays, toDateString } from './dates';

// Ideas start 30 days from today as a placeholder; the user then taps Edit to set real dates.
export const DEFAULT_START_OFFSET_DAYS = 30;

export function buildTripFromDestination(destination: Destination, today: Date = new Date()): TripInput {
  const start = addDays(today, DEFAULT_START_OFFSET_DAYS);
  return {
    name: `${destination.city} getaway`,
    destination: `${destination.city}, ${destination.country}`,
    emoji: destination.emoji,
    startDate: toDateString(start),
    endDate: toDateString(addDays(start, destination.days.length - 1)),
    budget: 0, // no budget yet; the user can add one on the Edit screen
    currency: 'MYR',
  };
}

export function buildPlansFromDestination(destination: Destination, tripId: string): ItineraryItemInput[] {
  return destination.days.flatMap((stops, index) =>
    stops.map(([time, title, location]) => ({
      tripId,
      dayNumber: index + 1,
      time,
      title,
      location,
      note: '',
    })),
  );
}
