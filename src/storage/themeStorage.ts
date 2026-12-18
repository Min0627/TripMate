// Saves and loads which theme the user picked. Same idea as profileStorage.ts.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { ACCENTS, DEFAULT_THEME_ID } from '../constants/theme';

const THEME_KEY = 'tripmate:theme:v1';

// Saved ids look like "light-indigo", "dark-rose" or "auto-ocean" (auto = follow the phone's
// light/dark setting). Names from older versions of the app are mapped to something close.
export function normalizeThemeId(saved: string): string {
  const match = /^(auto|light|dark)-([a-z]+)$/.exec(saved);
  if (match && ACCENTS.some((accent) => accent.id === match[2])) return saved;
  return ['midnight', 'noir', 'emerald'].includes(saved) ? 'dark-indigo' : DEFAULT_THEME_ID;
}

// Returns the saved theme id, the default on first launch, or null if reading failed
// (so the caller knows NOT to overwrite what is saved).
export async function loadThemeId(): Promise<string | null> {
  try {
    const saved = await AsyncStorage.getItem(THEME_KEY);
    if (saved === null) return DEFAULT_THEME_ID;
    return normalizeThemeId(saved);
  } catch (error) {
    console.warn('Could not load theme:', error);
    return null;
  }
}

export async function saveThemeId(id: string): Promise<void> {
  try {
    await AsyncStorage.setItem(THEME_KEY, id);
  } catch (error) {
    console.warn('Could not save theme:', error);
  }
}
