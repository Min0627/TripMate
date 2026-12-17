// Helpers for reminders: when does the event happen, when should the alert fire, and what
// should it say. No UI code and no phone code here, so it is easy to test.

import { Reminder, ReminderKind, Trip } from '../types/trip';
import { addDays, parseDateString } from './dates';

export const REMINDER_KINDS: { id: ReminderKind; label: string; emoji: string }[] = [
  { id: 'flight', label: 'Flight', emoji: '✈️' },
  { id: 'train', label: 'Train', emoji: '🚆' },
  { id: 'stay', label: 'Check-in', emoji: '🏨' },
  { id: 'other', label: 'Other', emoji: '🔔' },
];

export function getKind(id: ReminderKind) {
  return REMINDER_KINDS.find((kind) => kind.id === id) ?? REMINDER_KINDS[3];
}

// How long before the event the alert should go off.
export const ALERT_OPTIONS: { minutes: number; label: string; phrase: string }[] = [
  { minutes: 0, label: 'On time', phrase: 'Now' },
  { minutes: 30, label: '30 min before', phrase: 'In 30 minutes' },
  { minutes: 60, label: '1 hour before', phrase: 'In 1 hour' },
  { minutes: 180, label: '3 hours before', phrase: 'In 3 hours' },
  { minutes: 1440, label: '1 day before', phrase: 'Tomorrow' },
];

export function getAlertOption(minutes: number) {
  return ALERT_OPTIONS.find((option) => option.minutes === minutes) ?? ALERT_OPTIONS[0];
}

export function getReminderDayLabel(dayNumber: number): string {
  return dayNumber === 0 ? 'Day before' : `Day ${dayNumber}`;
}

// The date and time the event itself happens (local time on the phone).
// Day 1 is the trip's start date; day 0 is the day before it.
export function getEventDate(trip: Trip, dayNumber: number, time: string): Date {
  const date = addDays(parseDateString(trip.startDate), dayNumber - 1);
  const [hours, minutes] = time.split(':').map(Number);
  date.setHours(hours, minutes, 0, 0);
  return date;
}

// When the alert should go off: the event time minus the "alert before" amount.
export function getFireDate(trip: Trip, reminder: Pick<Reminder, 'dayNumber' | 'time' | 'alertBeforeMinutes'>): Date {
  const event = getEventDate(trip, reminder.dayNumber, reminder.time);
  return new Date(event.getTime() - reminder.alertBeforeMinutes * 60 * 1000);
}

// "scheduled" = the phone has the alert. "passed" = that moment is over.
// "off" = still in the future, but no alert is set (permission refused, or a web browser).
export type ReminderStatus = 'scheduled' | 'passed' | 'off';

export function getReminderStatus(trip: Trip, reminder: Reminder, now: Date = new Date()): ReminderStatus {
  if (getFireDate(trip, reminder).getTime() <= now.getTime()) return 'passed';
  return reminder.notificationId === null ? 'off' : 'scheduled';
}

export function getReminderTitle(reminder: Pick<Reminder, 'kind' | 'title'>): string {
  return reminder.title === '' ? getKind(reminder.kind).label : reminder.title;
}

// The alert's text. Title: "✈️ Flight MH370". Body: "In 3 hours · Tokyo spring, Day 1 at 09:30".
export function getAlertText(trip: Trip, reminder: Reminder): { title: string; body: string } {
  const phrase =
    reminder.alertBeforeMinutes === 1440
      ? `Tomorrow at ${reminder.time}`
      : getAlertOption(reminder.alertBeforeMinutes).phrase;
  return {
    title: `${getKind(reminder.kind).emoji} ${getReminderTitle(reminder)}`,
    body: `${phrase} · ${trip.name}, ${getReminderDayLabel(reminder.dayNumber)} at ${reminder.time}`,
  };
}

// True if that moment is already over. Kept here (not inside a screen) so screens stay "pure".
export function hasPassed(date: Date, now: Date = new Date()): boolean {
  return date.getTime() <= now.getTime();
}

// Earliest alert first, so the list reads like a timeline.
export function sortReminders(trip: Trip, reminders: Reminder[]): Reminder[] {
  return [...reminders].sort(
    (a, b) => getEventDate(trip, a.dayNumber, a.time).getTime() - getEventDate(trip, b.dayNumber, b.time).getTime(),
  );
}
