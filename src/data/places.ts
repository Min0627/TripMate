// All the places for Explore and for the destination dropdown in the trip form.
// Each continent lives in its own file in the "places" folder. To add a place, add one
// place(...) block to the right file. Search and the dropdown pick it up on their own.

import { AFRICA } from './places/africa';
import { AMERICAS } from './places/americas';
import { ASIA } from './places/asia';
import { EUROPE } from './places/europe';
import { OCEANIA } from './places/oceania';
import { ContinentId, Place } from './places/types';

export type { ContinentId, Highlight, HighlightKind, Place } from './places/types';

export const CONTINENTS: { id: ContinentId; label: string; emoji: string }[] = [
  { id: 'asia', label: 'Asia', emoji: '🏯' },
  { id: 'europe', label: 'Europe', emoji: '🏰' },
  { id: 'north-america', label: 'North America', emoji: '🗽' },
  { id: 'south-america', label: 'South America', emoji: '🌴' },
  { id: 'africa', label: 'Africa', emoji: '🦁' },
  { id: 'oceania', label: 'Oceania', emoji: '🏄' },
];

export const PLACES: Place[] = [...ASIA, ...EUROPE, ...AMERICAS, ...AFRICA, ...OCEANIA];

// "Tokyo, Japan"
export function placeName(item: Place): string {
  return `${item.city}, ${item.country}`;
}

export function getPlace(id: string): Place | undefined {
  return PLACES.find((item) => item.id === id);
}

// Looks a typed destination up in the list, e.g. "Tokyo, Japan" -> the Tokyo place.
export function findPlaceByName(name: string): Place | undefined {
  const wanted = name.trim().toLowerCase();
  return PLACES.find((item) => placeName(item).toLowerCase() === wanted);
}

// Words is lower-case; every word must appear in the city, country, tagline or food.
export function searchPlaces(query: string, continent: ContinentId | 'all' = 'all'): Place[] {
  const words = query.toLowerCase().split(/\s+/).filter((word) => word !== '');
  return PLACES.filter((item) => {
    if (continent !== 'all' && item.continent !== continent) return false;
    const text = `${item.city} ${item.country} ${item.tagline} ${item.mustEat} ${item.highlights.map((h) => h[0]).join(' ')}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });
}

export function budgetLabel(level: 1 | 2 | 3): string {
  return level === 1 ? '$ Easy on the wallet' : level === 2 ? '$$ Mid-range' : '$$$ On the pricey side';
}
