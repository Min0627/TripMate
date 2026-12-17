// Saves and loads which theme the user picked. Same idea as profileStorage.ts.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { DEFAULT_THEME_ID, themes } from '../constants/theme';

const THEME_KEY = 'tripmate:theme:v1';

// Returns the saved theme id, the default on first launch, or null if reading failed
// (so the caller knows NOT to overwrite what is saved).
export async function loadThemeId(): Promise<string | null> {
  try {
    const saved = await AsyncStorage.getItem(THEME_KEY);
    if (saved === null) return DEFAULT_THEME_ID;
    // If a theme was removed in a later version, fall back to the default.
    return themes.some((theme) => theme.id === saved) ? saved : DEFAULT_THEME_ID;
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
