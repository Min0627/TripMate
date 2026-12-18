// Turns an Explore place and the highlights you picked into a real trip and itinerary. No UI code here.

import { Highlight, Place, placeName } from '../data/places';
import { ItineraryItemInput, TripInput } from '../types/trip';
import { addDays, toDateString } from './dates';

// New trips start 30 days from today as a placeholder; the user then taps Edit to set real dates.
export const DEFAULT_START_OFFSET_DAYS = 30;
export const MIN_TRIP_DAYS = 3;

export function buildTripFromPlace(item: Place, pickCount: number, today: Date = new Date()): TripInput {
  const start = addDays(today, DEFAULT_START_OFFSET_DAYS);
  const days = Math.max(MIN_TRIP_DAYS, pickCount);
  return {
    name: `${item.city} getaway`,
    destination: placeName(item),
    emoji: item.emoji,
    startDate: toDateString(start),
    endDate: toDateString(addDays(start, days - 1)),
    budget: 0, // no budget yet; the user can add one on the Edit screen
    currency: item.currency,
  };
}

// One pick per day, in the order they appear in the list. "location" is the place name,
// so "Open in Maps" finds it.
export function buildPlansFromPicks(item: Place, picks: Highlight[], tripId: string): ItineraryItemInput[] {
  return picks.map(([name, , about], index) => ({
    tripId,
    dayNumber: index + 1,
    time: '',
    title: name,
    location: `${name}, ${item.city}`,
    note: about,
  }));
}

// Adding picks to a trip that already has plans: they all go on Day 1, with no time set.
export function buildPlansForExistingTrip(item: Place, picks: Highlight[], tripId: string): ItineraryItemInput[] {
  return buildPlansFromPicks(item, picks, tripId).map((plan) => ({ ...plan, dayNumber: 1 }));
}
