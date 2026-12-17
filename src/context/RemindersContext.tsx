// Shares all reminders with every screen, saves them, and keeps the phone's scheduled
// alerts in step with them (schedule on save, cancel on delete, move when trip dates change).
// Screens call useReminders() and never talk to the notification system directly.

import { createContext, ReactNode, useContext, useEffect, useRef, useState } from 'react';
import { Alert } from 'react-native';
import { cancelAlert, ensurePermission, scheduleAlert } from '../services/notifications';
import { loadReminders, saveReminders } from '../storage/reminderStorage';
import { Reminder, ReminderInput, Trip } from '../types/trip';
import { getAlertText, getFireDate } from '../utils/reminders';
import { createId } from '../utils/trips';

// What happened when we tried to set the alert, so the screen can explain it:
//  scheduled   - all good
//  passed      - the alert time is already over, so no alert was set
//  denied      - the user hasn't allowed notifications
//  unsupported - a web browser, which can't show phone alerts
export type SaveOutcome = 'scheduled' | 'passed' | 'denied' | 'unsupported';

interface RemindersContextValue {
  reminders: Reminder[];
  isLoading: boolean;
  saveReminder: (trip: Trip, input: ReminderInput, existingId?: string) => Promise<SaveOutcome>;
  deleteReminder: (id: string) => void;
  deleteRemindersForTrip: (tripId: string) => void; // used when a whole trip is deleted
  rescheduleForTrip: (trip: Trip) => void; // used when a trip's dates change
  getReminderById: (id: string) => Reminder | undefined;
}

const RemindersContext = createContext<RemindersContextValue | null>(null);

// Sets the phone alert for one reminder. Returns the alert's id (or null) and what happened.
async function schedule(trip: Trip, reminder: Reminder): Promise<{ notificationId: string | null; outcome: SaveOutcome }> {
  const fireAt = getFireDate(trip, reminder);
  if (fireAt.getTime() <= Date.now() + 1000) return { notificationId: null, outcome: 'passed' };
  const permission = await ensurePermission();
  if (permission !== 'granted') return { notificationId: null, outcome: permission };
  const { title, body } = getAlertText(trip, reminder);
  const notificationId = await scheduleAlert(title, body, fireAt, { tripId: trip.id });
  return { notificationId, outcome: notificationId === null ? 'denied' : 'scheduled' };
}

export function RemindersProvider({ children }: { children: ReactNode }) {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Saving stays OFF until a successful load, so the empty starting list
  // can never overwrite reminders that are already saved on the phone.
  const canSave = useRef(false);

  useEffect(() => {
    loadReminders().then((saved) => {
      if (saved === null) {
        Alert.alert(
          'Could not load your reminders',
          'Close and reopen TripMate to try again. New changes won’t be saved until then.',
        );
      } else {
        setReminders(saved);
        canSave.current = true;
      }
      setIsLoading(false);
    });
  }, []);

  useEffect(() => {
    if (canSave.current) {
      saveReminders(reminders);
    }
  }, [reminders]);

  const saveReminder = async (trip: Trip, input: ReminderInput, existingId?: string): Promise<SaveOutcome> => {
    const existing = existingId ? reminders.find((reminder) => reminder.id === existingId) : undefined;
    // An edited reminder gets a fresh alert, so cancel the old one first.
    if (existing) await cancelAlert(existing.notificationId);

    const draft: Reminder = { ...input, id: existing?.id ?? createId(), notificationId: null };
    const { notificationId, outcome } = await schedule(trip, draft);
    const saved: Reminder = { ...draft, notificationId };

    setReminders((current) =>
      existing ? current.map((reminder) => (reminder.id === saved.id ? saved : reminder)) : [...current, saved],
    );
    return outcome;
  };

  const deleteReminder = (id: string) => {
    const reminder = reminders.find((item) => item.id === id);
    if (reminder) cancelAlert(reminder.notificationId);
    setReminders((current) => current.filter((item) => item.id !== id));
  };

  const deleteRemindersForTrip = (tripId: string) => {
    reminders.filter((item) => item.tripId === tripId).forEach((item) => cancelAlert(item.notificationId));
    setReminders((current) => current.filter((item) => item.tripId !== tripId));
  };

  // After a trip's dates change, every alert has to move with them.
  const rescheduleForTrip = (trip: Trip) => {
    const mine = reminders.filter((item) => item.tripId === trip.id);
    if (mine.length === 0) return;
    Promise.all(
      mine.map(async (reminder) => {
        await cancelAlert(reminder.notificationId);
        const { notificationId } = await schedule(trip, { ...reminder, notificationId: null });
        return { id: reminder.id, notificationId };
      }),
    ).then((results) => {
      setReminders((current) =>
        current.map((item) => {
          const result = results.find((entry) => entry.id === item.id);
          return result ? { ...item, notificationId: result.notificationId } : item;
        }),
      );
    });
  };

  const getReminderById = (id: string) => reminders.find((reminder) => reminder.id === id);

  return (
    <RemindersContext.Provider
      value={{ reminders, isLoading, saveReminder, deleteReminder, deleteRemindersForTrip, rescheduleForTrip, getReminderById }}
    >
      {children}
    </RemindersContext.Provider>
  );
}

// The hook screens use: const { reminders, saveReminder } = useReminders();
export function useReminders(): RemindersContextValue {
  const context = useContext(RemindersContext);
  if (!context) {
    throw new Error('useReminders must be used inside <RemindersProvider>.');
  }
  return context;
}
