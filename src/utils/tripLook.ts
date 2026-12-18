// How a trip looks: its gradient color and its countdown text. No UI code here.

import { Trip } from '../types/trip';
import { daysUntil, parseDateString } from './dates';

// Dark enough that white text on top is always easy to read.
const GRADIENTS: [string, string][] = [
  ['#4338CA', '#7C3AED'],
  ['#075985', '#0891B2'],
  ['#065F46', '#059669'],
  ['#BE123C', '#EA580C'],
  ['#6D28D9', '#BE185D'],
  ['#115E59', '#0E7490'],
  ['#92400E', '#C2410C'],
  ['#1E40AF', '#2563EB'],
];

// The same destination always gets the same colors, so "Tokyo" is always the same blue-violet.
export function getTripGradient(destination: string): [string, string] {
  let hash = 0;
  for (const char of destination.toLowerCase()) hash = (hash * 31 + char.charCodeAt(0)) % 9973;
  return GRADIENTS[hash % GRADIENTS.length];
}

export interface Countdown {
  number?: number; // set when we can count up, e.g. 12
  text: string; // e.g. "12", "Today", "Now"
  label: string; // e.g. "days to go"
}

export function getCountdown(trip: Trip, today: Date = new Date()): Countdown {
  const days = daysUntil(parseDateString(trip.startDate), today);
  if (days > 1) return { number: days, text: String(days), label: 'days to go' };
  if (days === 1) return { number: 1, text: '1', label: 'day to go' };
  if (days === 0) return { text: 'Today', label: 'you fly out' };
  if (daysUntil(parseDateString(trip.endDate), today) >= 0) return { text: 'Now', label: 'trip in progress' };
  return { text: 'Done', label: 'welcome home' };
}
