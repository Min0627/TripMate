// A little line of travel inspiration that changes every day.

const TAGLINES = [
  'Somewhere good is waiting.',
  'Pack light, plan well.',
  'Small plans make big adventures.',
  'Your next story starts with a ticket.',
  'Wander on purpose.',
  'Leave a little room in the suitcase.',
  'The best view comes after the climb.',
];

// Which day of the year it is (1 to 366).
function dayOfYear(date: Date): number {
  const startOfYear = new Date(date.getFullYear(), 0, 0);
  return Math.floor((date.getTime() - startOfYear.getTime()) / (24 * 60 * 60 * 1000));
}

export function getDailyTagline(now: Date = new Date()): string {
  return TAGLINES[dayOfYear(now) % TAGLINES.length];
}
