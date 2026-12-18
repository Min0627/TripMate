// Saves and loads bookings on the phone. Same idea as journalStorage.ts.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Booking, BookingKind } from '../types/booking';

const BOOKINGS_KEY = 'tripmate:bookings:v1';
const KINDS: BookingKind[] = ['flight', 'hotel', 'train', 'activity', 'other'];

const text = (value: unknown): string => (typeof value === 'string' ? value : '');

// Checks that something loaded from storage really looks like a booking.
function toBooking(value: unknown): Booking | null {
  if (typeof value !== 'object' || value === null) return null;
  const v = value as Record<string, unknown>;
  if (typeof v.id !== 'string' || typeof v.tripId !== 'string') return null;
  const booking: Booking = {
    id: v.id,
    tripId: v.tripId,
    kind: KINDS.includes(v.kind as BookingKind) ? (v.kind as BookingKind) : 'other',
    title: text(v.title),
    code: text(v.code),
    details: text(v.details),
  };
  // A booking with no name, no code and no details has nothing to show.
  return booking.title.trim() === '' && booking.code.trim() === '' && booking.details.trim() === '' ? null : booking;
}

// Returns the saved bookings, an empty list on first launch,
// or null if reading failed (so the caller knows NOT to overwrite saved data).
export async function loadBookings(): Promise<Booking[] | null> {
  try {
    const json = await AsyncStorage.getItem(BOOKINGS_KEY);
    if (json === null) return [];
    const data: unknown = JSON.parse(json);
    if (!Array.isArray(data)) return [];
    return data.map(toBooking).filter((booking): booking is Booking => booking !== null);
  } catch (error) {
    console.warn('Could not load bookings:', error);
    return null;
  }
}

export async function saveBookings(bookings: Booking[]): Promise<void> {
  try {
    await AsyncStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
  } catch (error) {
    console.warn('Could not save bookings:', error);
  }
}
