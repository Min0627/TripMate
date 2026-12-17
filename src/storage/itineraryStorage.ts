// Saves and loads itinerary plans on the phone. Same idea as tripStorage.ts.
// All plans for all trips live in one list; each plan knows its trip through `tripId`.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { ItineraryItem } from '../types/trip';

const ITINERARY_KEY = 'tripmate:itinerary:v1';

// Checks that something loaded from storage really looks like a plan, so one damaged
// entry can't crash the app. Plans saved by older versions may lack a note, so we fill it in.
function toItem(value: unknown): ItineraryItem | null {
  if (typeof value !== 'object' || value === null) return null;
  const v = value as Record<string, unknown>;
  if (typeof v.id !== 'string' || typeof v.tripId !== 'string') return null;
  if (typeof v.dayNumber !== 'number' || typeof v.title !== 'string') return null;
  return {
    id: v.id,
    tripId: v.tripId,
    dayNumber: v.dayNumber,
    time: typeof v.time === 'string' ? v.time : '',
    title: v.title,
    location: typeof v.location === 'string' ? v.location : '',
    note: typeof v.note === 'string' ? v.note : '',
  };
}

// Returns the saved plans, an empty list on first launch,
// or null if reading failed (so the caller knows NOT to overwrite saved data).
export async function loadItems(): Promise<ItineraryItem[] | null> {
  try {
    const json = await AsyncStorage.getItem(ITINERARY_KEY);
    if (json === null) return [];
    const data: unknown = JSON.parse(json);
    if (!Array.isArray(data)) return [];
    return data.map(toItem).filter((item): item is ItineraryItem => item !== null);
  } catch (error) {
    console.warn('Could not load itinerary:', error);
    return null;
  }
}

export async function saveItems(items: ItineraryItem[]): Promise<void> {
  try {
    await AsyncStorage.setItem(ITINERARY_KEY, JSON.stringify(items));
  } catch (error) {
    console.warn('Could not save itinerary:', error);
  }
}
