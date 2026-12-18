// Helpers for the bookings list. No UI code here.

import { Booking, BookingKind } from '../types/booking';

export const BOOKING_KINDS: { id: BookingKind; label: string; emoji: string }[] = [
  { id: 'flight', label: 'Flight', emoji: '✈️' },
  { id: 'hotel', label: 'Hotel', emoji: '🏨' },
  { id: 'train', label: 'Train', emoji: '🚆' },
  { id: 'activity', label: 'Activity', emoji: '🎟️' },
  { id: 'other', label: 'Other', emoji: '📄' },
];

export function getKind(id: BookingKind) {
  return BOOKING_KINDS.find((kind) => kind.id === id) ?? BOOKING_KINDS[4];
}

export function getBookingsForTrip(bookings: Booking[], tripId: string): Booking[] {
  return bookings.filter((booking) => booking.tripId === tripId);
}

// What to show as the name: the title, else the code, else the kind's name.
export function getBookingTitle(booking: Pick<Booking, 'kind' | 'title' | 'code'>): string {
  if (booking.title !== '') return booking.title;
  if (booking.code !== '') return booking.code;
  return getKind(booking.kind).label;
}

// Codes are easier to read out loud and compare when they are capitals with no stray spaces.
export function cleanCode(text: string): string {
  return text.trim().toUpperCase();
}
