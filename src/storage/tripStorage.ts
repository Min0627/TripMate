// Saves and loads trips on the phone using AsyncStorage (a simple key-value store).
// This is the ONLY file that talks to storage, so we can swap it out later
// (for example, for cloud sync) without touching any screens.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Trip } from '../types/trip';

// The ":v1" lets us change the data shape later and convert old saved data safely.
const TRIPS_KEY = 'tripmate:trips:v1';

// Returns the saved trips, an empty list on first launch,
// or null if reading failed (so the caller knows NOT to overwrite saved data).
export async function loadTrips(): Promise<Trip[] | null> {
  try {
    const json = await AsyncStorage.getItem(TRIPS_KEY);
    if (json === null) return [];
    const data: unknown = JSON.parse(json);
    return Array.isArray(data) ? (data as Trip[]) : [];
  } catch (error) {
    console.warn('Could not load trips:', error);
    return null;
  }
}

export async function saveTrips(trips: Trip[]): Promise<void> {
  try {
    await AsyncStorage.setItem(TRIPS_KEY, JSON.stringify(trips));
  } catch (error) {
    console.warn('Could not save trips:', error);
  }
}
