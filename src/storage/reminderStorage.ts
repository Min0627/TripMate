// Saves and loads reminders on the phone. Same idea as expenseStorage.ts.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Reminder, ReminderKind } from '../types/trip';
import { normalizeTime } from '../utils/itinerary';

const REMINDERS_KEY = 'tripmate:reminders:v1';
const KINDS: ReminderKind[] = ['flight', 'train', 'stay', 'other'];

// Checks that something loaded from storage really looks like a reminder, so one damaged
// entry can't crash the app. A reminder without a valid time can't be scheduled, so it is skipped.
function toReminder(value: unknown): Reminder | null {
  if (typeof value !== 'object' || value === null) return null;
  const v = value as Record<string, unknown>;
  if (typeof v.id !== 'string' || typeof v.tripId !== 'string') return null;
  if (typeof v.dayNumber !== 'number' || v.dayNumber < 0) return null;
  const time = typeof v.time === 'string' ? normalizeTime(v.time) : null;
  if (time === null || time === '') return null;
  return {
    id: v.id,
    tripId: v.tripId,
    kind: KINDS.includes(v.kind as ReminderKind) ? (v.kind as ReminderKind) : 'other',
    title: typeof v.title === 'string' ? v.title : '',
    dayNumber: v.dayNumber,
    time,
    alertBeforeMinutes:
      typeof v.alertBeforeMinutes === 'number' && v.alertBeforeMinutes >= 0 ? v.alertBeforeMinutes : 0,
    notificationId: typeof v.notificationId === 'string' ? v.notificationId : null,
  };
}

// Returns the saved reminders, an empty list on first launch,
// or null if reading failed (so the caller knows NOT to overwrite saved data).
export async function loadReminders(): Promise<Reminder[] | null> {
  try {
    const json = await AsyncStorage.getItem(REMINDERS_KEY);
    if (json === null) return [];
    const data: unknown = JSON.parse(json);
    if (!Array.isArray(data)) return [];
    return data.map(toReminder).filter((reminder): reminder is Reminder => reminder !== null);
  } catch (error) {
    console.warn('Could not load reminders:', error);
    return null;
  }
}

export async function saveReminders(reminders: Reminder[]): Promise<void> {
  try {
    await AsyncStorage.setItem(REMINDERS_KEY, JSON.stringify(reminders));
  } catch (error) {
    console.warn('Could not save reminders:', error);
  }
}
