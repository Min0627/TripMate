// Shares every trip's journal entries with all screens, and saves changes automatically.

import { createContext, ReactNode, useContext, useEffect, useRef, useState } from 'react';
import { Alert } from 'react-native';
import { loadJournal, saveJournal } from '../storage/journalStorage';
import { JournalEntry, JournalEntryInput } from '../types/journal';
import { createId } from '../utils/trips';

interface JournalContextValue {
  entries: JournalEntry[];
  isLoading: boolean;
  addEntry: (input: JournalEntryInput) => void;
  deleteEntry: (id: string) => void;
  deleteEntriesForTrip: (tripId: string) => void; // used when a whole trip is deleted
}

const JournalContext = createContext<JournalContextValue | null>(null);

export function JournalProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Saving stays OFF until a successful load, so the empty starting list
  // can never overwrite entries that are already saved on the phone.
  const canSave = useRef(false);

  useEffect(() => {
    loadJournal().then((saved) => {
      if (saved === null) {
        Alert.alert(
          'Could not load your journal',
          'Close and reopen TripMate to try again. New changes won’t be saved until then.',
        );
      } else {
        setEntries(saved);
        canSave.current = true;
      }
      setIsLoading(false);
    });
  }, []);

  useEffect(() => {
    if (canSave.current) {
      saveJournal(entries);
    }
  }, [entries]);

  const addEntry = (input: JournalEntryInput) => {
    setEntries((current) => [
      ...current,
      { ...input, text: input.text.trim(), id: createId(), createdAt: new Date().toISOString() },
    ]);
  };

  const deleteEntry = (id: string) => {
    setEntries((current) => current.filter((entry) => entry.id !== id));
  };

  const deleteEntriesForTrip = (tripId: string) => {
    setEntries((current) => current.filter((entry) => entry.tripId !== tripId));
  };

  return (
    <JournalContext.Provider value={{ entries, isLoading, addEntry, deleteEntry, deleteEntriesForTrip }}>
      {children}
    </JournalContext.Provider>
  );
}

// The hook screens use: const { entries, addEntry } = useJournal();
export function useJournal(): JournalContextValue {
  const context = useContext(JournalContext);
  if (!context) {
    throw new Error('useJournal must be used inside <JournalProvider>.');
  }
  return context;
}
