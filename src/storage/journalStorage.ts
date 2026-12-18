// Saves and loads journal entries on the phone. Same idea as packingStorage.ts.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { JournalEntry } from '../types/journal';
import { MOODS } from '../utils/journal';

const JOURNAL_KEY = 'tripmate:journal:v1';

// Checks that something loaded from storage really looks like a journal entry.
function toEntry(value: unknown): JournalEntry | null {
  if (typeof value !== 'object' || value === null) return null;
  const v = value as Record<string, unknown>;
  if (typeof v.id !== 'string' || typeof v.tripId !== 'string') return null;
  if (typeof v.text !== 'string' || v.text.trim() === '') return null;
  if (typeof v.dayNumber !== 'number' || v.dayNumber < 0) return null;
  return {
    id: v.id,
    tripId: v.tripId,
    dayNumber: v.dayNumber,
    mood: MOODS.some((mood) => mood.emoji === v.mood) ? (v.mood as string) : '',
    text: v.text,
    createdAt: typeof v.createdAt === 'string' ? v.createdAt : '',
  };
}

// Returns the saved entries, an empty list on first launch,
// or null if reading failed (so the caller knows NOT to overwrite saved data).
export async function loadJournal(): Promise<JournalEntry[] | null> {
  try {
    const json = await AsyncStorage.getItem(JOURNAL_KEY);
    if (json === null) return [];
    const data: unknown = JSON.parse(json);
    if (!Array.isArray(data)) return [];
    return data.map(toEntry).filter((entry): entry is JournalEntry => entry !== null);
  } catch (error) {
    console.warn('Could not load the journal:', error);
    return null;
  }
}

export async function saveJournal(entries: JournalEntry[]): Promise<void> {
  try {
    await AsyncStorage.setItem(JOURNAL_KEY, JSON.stringify(entries));
  } catch (error) {
    console.warn('Could not save the journal:', error);
  }
}
