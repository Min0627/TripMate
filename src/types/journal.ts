// The shape of one journal entry (a memory written during a trip).

export interface JournalEntry {
  id: string;
  tripId: string;
  dayNumber: number; // 0 = before the trip, 1 = first day
  mood: string; // one of MOODS' emoji, or "" for no mood
  text: string;
  createdAt: string; // full timestamp, so entries on the same day keep their order
}

export type JournalEntryInput = Omit<JournalEntry, 'id' | 'createdAt'>;
