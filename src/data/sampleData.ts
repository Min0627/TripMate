// Temporary sample data so we can build the dashboard before adding real storage.
// Dates are calculated from "today", so the countdown always looks realistic.

import { Expense, ItineraryItem, Trip } from '../types/trip';
import { addDays } from '../utils/dates';

const today = new Date();

export const sampleTrip: Trip = {
  id: 'trip-1',
  name: 'Spring in Tokyo',
  destination: 'Tokyo, Japan',
  emoji: '🗼',
  startDate: addDays(today, 12),
  endDate: addDays(today, 18),
  budget: 6000,
  currency: 'MYR',
};

export const sampleExpenses: Expense[] = [
  { id: 'e1', tripId: 'trip-1', title: 'Return flights', amount: 1850, category: 'transport' },
  { id: 'e2', tripId: 'trip-1', title: 'Hotel deposit', amount: 1000, category: 'stay' },
  { id: 'e3', tripId: 'trip-1', title: 'Tokyo subway pass', amount: 90, category: 'transport' },
];

export const sampleItinerary: ItineraryItem[] = [
  { id: 'i1', tripId: 'trip-1', dayNumber: 1, time: '08:30', title: 'Land at Haneda', location: 'Haneda Airport' },
  { id: 'i2', tripId: 'trip-1', dayNumber: 1, time: '11:00', title: 'Hotel check-in', location: 'Shinjuku' },
  { id: 'i3', tripId: 'trip-1', dayNumber: 1, time: '14:00', title: 'Walk to Meiji Shrine', location: 'Shibuya' },
  { id: 'i4', tripId: 'trip-1', dayNumber: 1, time: '19:00', title: 'Yakitori dinner', location: 'Omoide Yokocho' },
];
