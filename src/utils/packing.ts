// Helpers for the packing list. No UI code here.

import { PackingItem } from '../types/trip';

// A small starter list the user can add with one tap, then edit freely.
export const STARTER_ITEMS: string[] = [
  'Passport',
  'Phone charger',
  'Power bank',
  'Travel adapter',
  'Wallet and cards',
  'Medicines',
  'Toothbrush and toothpaste',
  'Underwear and socks',
  'T-shirts',
  'Comfortable shoes',
  'Umbrella or rain jacket',
  'Sunscreen',
];

export function getItemsForTrip(items: PackingItem[], tripId: string): PackingItem[] {
  return items.filter((item) => item.tripId === tripId);
}

export function getPackedCount(items: PackingItem[]): number {
  return items.filter((item) => item.packed).length;
}

// Things still to pack come first, packed things sink to the bottom. Order is otherwise kept.
export function sortForDisplay(items: PackingItem[]): PackingItem[] {
  return [...items.filter((item) => !item.packed), ...items.filter((item) => item.packed)];
}

// True if the trip already has an item with this name (ignoring capitals and extra spaces).
export function hasItemNamed(items: PackingItem[], name: string): boolean {
  const wanted = name.trim().toLowerCase();
  return items.some((item) => item.name.trim().toLowerCase() === wanted);
}
