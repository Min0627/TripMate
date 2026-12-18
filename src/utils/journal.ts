// Helpers for the trip journal. No UI code here.

import { JournalEntry } from '../types/journal';

export const MOODS: { emoji: string; label: string }[] = [
  { emoji: '😍', label: 'Amazing' },
  { emoji: '😊', label: 'Good' },
  { emoji: '😐', label: 'Okay' },
  { emoji: '😫', label: 'Tough' },
];

export function getEntriesForTrip(entries: JournalEntry[], tripId: string): JournalEntry[] {
  return entries.filter((entry) => entry.tripId === tripId);
}

// Like a diary: earlier days first, and within a day the order they were written.
export function sortEntries(entries: JournalEntry[]): JournalEntry[] {
  return [...entries].sort((a, b) => a.dayNumber - b.dayNumber || a.createdAt.localeCompare(b.createdAt));
}

export function getMoodLabel(emoji: string): string {
  return MOODS.find((mood) => mood.emoji === emoji)?.label ?? '';
}
