// Turns a trip and its plans into plain text that can be sent to friends. No UI code here.
// Only the itinerary is shared. Budget, expenses and reminders stay private.

import { ItineraryItem, Trip } from '../types/trip';
import { formatLongDate, formatShortDate, parseDateString, tripLengthInDays } from './dates';
import { getDayCount, getDayDate, getItemsForDay } from './itinerary';

export function buildShareText(trip: Trip, items: ItineraryItem[]): string {
  const length = tripLengthInDays(trip.startDate, trip.endDate);
  const lines: string[] = [
    `${trip.emoji} ${trip.name}`,
    `${trip.destination} · ${formatShortDate(parseDateString(trip.startDate))} to ${formatShortDate(
      parseDateString(trip.endDate),
    )} · ${length === 1 ? 'Day trip' : `${length} days, ${length - 1} nights`}`,
  ];

  const dayCount = getDayCount(trip, items);
  for (let day = 1; day <= dayCount; day++) {
    lines.push('', `Day ${day} · ${formatLongDate(getDayDate(trip, day))}`);
    const dayItems = getItemsForDay(items, trip.id, day);
    if (dayItems.length === 0) {
      lines.push('Nothing planned yet');
      continue;
    }
    for (const item of dayItems) {
      const time = item.time === '' ? 'Any time' : item.time;
      const place = item.location === '' ? '' : ` (${item.location})`;
      lines.push(`${time}  ${item.title}${place}`);
      if (item.note !== '') lines.push(`   ${item.note}`);
    }
  }

  lines.push('', 'Planned with TripMate ✈️');
  return lines.join('\n');
}
