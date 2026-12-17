// Small, reusable date helpers. Kept separate from UI code so they are easy to test.

const MS_PER_DAY = 24 * 60 * 60 * 1000;

export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

// Removes the time part, so "today at 11pm" and "today at 1am" count as the same day.
function startOfDay(date: Date): Date {
  const result = new Date(date);
  result.setHours(0, 0, 0, 0);
  return result;
}

// Whole days from `from` until `target`. Negative if the target is in the past.
export function daysUntil(target: Date, from: Date = new Date()): number {
  const diff = startOfDay(target).getTime() - startOfDay(from).getTime();
  return Math.round(diff / MS_PER_DAY);
}

export function formatShortDate(date: Date): string {
  return date.toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
}

export function getGreeting(now: Date = new Date()): string {
  const hour = now.getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}
