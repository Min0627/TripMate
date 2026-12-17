// Saves and loads packing items on the phone. Same idea as expenseStorage.ts.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { PackingItem } from '../types/trip';

const PACKING_KEY = 'tripmate:packing:v1';

// Checks that something loaded from storage really looks like a packing item.
function toItem(value: unknown): PackingItem | null {
  if (typeof value !== 'object' || value === null) return null;
  const v = value as Record<string, unknown>;
  if (typeof v.id !== 'string' || typeof v.tripId !== 'string') return null;
  if (typeof v.name !== 'string' || v.name.trim() === '') return null;
  return { id: v.id, tripId: v.tripId, name: v.name, packed: v.packed === true };
}

// Returns the saved items, an empty list on first launch,
// or null if reading failed (so the caller knows NOT to overwrite saved data).
export async function loadPacking(): Promise<PackingItem[] | null> {
  try {
    const json = await AsyncStorage.getItem(PACKING_KEY);
    if (json === null) return [];
    const data: unknown = JSON.parse(json);
    if (!Array.isArray(data)) return [];
    return data.map(toItem).filter((item): item is PackingItem => item !== null);
  } catch (error) {
    console.warn('Could not load the packing list:', error);
    return null;
  }
}

export async function savePacking(items: PackingItem[]): Promise<void> {
  try {
    await AsyncStorage.setItem(PACKING_KEY, JSON.stringify(items));
  } catch (error) {
    console.warn('Could not save the packing list:', error);
  }
}
