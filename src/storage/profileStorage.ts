// Saves and loads the profile on the phone using AsyncStorage (a simple key-value store).
// This is the ONLY file that talks to storage for the profile, so when real accounts
// arrive later we can swap it out without touching any screens.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { createDefaultProfile, Profile } from '../types/profile';

// The ":v1" lets us change the data shape later and convert old saved data safely.
const PROFILE_KEY = 'tripmate:profile:v1';

// Returns the saved profile, a fresh default profile on first launch,
// or null if reading failed (so the caller knows NOT to overwrite saved data).
export async function loadProfile(): Promise<Profile | null> {
  try {
    const json = await AsyncStorage.getItem(PROFILE_KEY);
    if (json === null) return createDefaultProfile();
    const data: unknown = JSON.parse(json);
    if (typeof data !== 'object' || data === null) return createDefaultProfile();
    // Fill in anything missing from older saves with default values.
    return { ...createDefaultProfile(), ...(data as Partial<Profile>) };
  } catch (error) {
    console.warn('Could not load profile:', error);
    return null;
  }
}

export async function saveProfile(profile: Profile): Promise<void> {
  try {
    await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch (error) {
    console.warn('Could not save profile:', error);
  }
}
