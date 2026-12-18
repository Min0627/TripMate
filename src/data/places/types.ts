// The shape of one place in the Explore list. Plain data: no prices or opening hours,
// because those change. "budget" is only a rough feel: 1 = easy on the wallet, 3 = pricey.

export type ContinentId = 'asia' | 'europe' | 'north-america' | 'south-america' | 'africa' | 'oceania';

export type HighlightKind = 'Sights' | 'Culture' | 'Nature' | 'Food' | 'Views' | 'Fun';

// [name, kind, short description]
export type Highlight = [name: string, kind: HighlightKind, about: string];

export interface Place {
  id: string;
  city: string;
  country: string;
  continent: ContinentId;
  emoji: string;
  currency: string; // the money used there, like "JPY"
  tagline: string;
  bestTime: string;
  budget: 1 | 2 | 3;
  mustEat: string;
  highlights: Highlight[];
}

// A short way to write one place, so the lists stay easy to read and extend.
export function place(
  city: string,
  country: string,
  continent: ContinentId,
  emoji: string,
  currency: string,
  tagline: string,
  bestTime: string,
  budget: 1 | 2 | 3,
  mustEat: string,
  highlights: Highlight[],
): Place {
  const id = `${city}-${country}`.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return { id, city, country, continent, emoji, currency, tagline, bestTime, budget, mustEat, highlights };
}
