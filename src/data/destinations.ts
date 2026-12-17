// Ready-made trip ideas for the Discover screen. It is plain data, so adding a new
// destination means adding one more block to the list below. No prices or opening hours
// are included, because those change; use the plan as a starting point and edit it.

export type ContinentId = 'asia' | 'europe' | 'north-america' | 'south-america' | 'africa' | 'oceania';

export const CONTINENTS: { id: ContinentId; label: string; emoji: string }[] = [
  { id: 'asia', label: 'Asia', emoji: '🏯' },
  { id: 'europe', label: 'Europe', emoji: '🏰' },
  { id: 'north-america', label: 'North America', emoji: '🗽' },
  { id: 'south-america', label: 'South America', emoji: '🌴' },
  { id: 'africa', label: 'Africa', emoji: '🦁' },
  { id: 'oceania', label: 'Oceania', emoji: '🏄' },
];

// One stop in a day: [time, what, where]
export type PlanStop = [time: string, title: string, location: string];

export interface Destination {
  id: string;
  continent: ContinentId;
  city: string;
  country: string;
  emoji: string;
  tagline: string;
  bestFor: string;
  days: PlanStop[][]; // days[0] is Day 1. The trip length is days.length days, days.length - 1 nights
}

export const DESTINATIONS: Destination[] = [
  {
    id: 'tokyo', continent: 'asia', city: 'Tokyo', country: 'Japan', emoji: '🏙️',
    tagline: 'Neon, temples and the best snacks of your life',
    bestFor: 'Food, city life, first-time Japan',
    days: [
      [['09:00', 'Senso-ji Temple', 'Asakusa'], ['12:30', 'Street food lunch', 'Nakamise Street'], ['18:00', 'Shibuya Crossing at dusk', 'Shibuya']],
      [['09:30', 'Meiji Shrine walk', 'Harajuku'], ['13:00', 'Ramen lunch', 'Shinjuku'], ['19:00', 'Night views from the observation deck', 'Shinjuku']],
      [['10:00', 'Tsukiji outer market breakfast', 'Tsukiji'], ['14:00', 'teamLab digital art', 'Toyosu'], ['18:30', 'Izakaya dinner', 'Yurakucho']],
    ],
  },
  {
    id: 'seoul', continent: 'asia', city: 'Seoul', country: 'South Korea', emoji: '🌸',
    tagline: 'Palaces by day, Korean BBQ by night',
    bestFor: 'Food, shopping, culture',
    days: [
      [['09:30', 'Gyeongbokgung Palace', 'Jongno'], ['12:30', 'Bibimbap lunch', 'Insadong'], ['18:00', 'Korean BBQ dinner', 'Mapo']],
      [['10:00', 'Bukchon Hanok Village', 'Bukchon'], ['14:00', 'Shopping and cafes', 'Hongdae'], ['19:30', 'N Seoul Tower sunset', 'Namsan']],
      [['10:30', 'Myeongdong street food', 'Myeongdong'], ['14:00', 'Han River picnic', 'Yeouido'], ['18:00', 'Night market snacks', 'Dongdaemun']],
    ],
  },
  {
    id: 'bali', continent: 'asia', city: 'Bali', country: 'Indonesia', emoji: '🌺',
    tagline: 'Rice terraces, beaches and slow mornings',
    bestFor: 'Relaxing, nature, couples',
    days: [
      [['09:00', 'Tegallalang rice terraces', 'Ubud'], ['13:00', 'Smoothie bowl lunch', 'Ubud'], ['17:30', 'Ubud Monkey Forest', 'Ubud']],
      [['06:00', 'Sunrise at Mount Batur', 'Kintamani'], ['12:00', 'Coffee plantation visit', 'Tampaksiring'], ['18:00', 'Traditional dance show', 'Ubud']],
      [['10:00', 'Beach time', 'Uluwatu'], ['16:30', 'Uluwatu Temple', 'Uluwatu'], ['18:30', 'Seafood dinner on the sand', 'Jimbaran']],
    ],
  },
  {
    id: 'paris', continent: 'europe', city: 'Paris', country: 'France', emoji: '🗼',
    tagline: 'Cafes, museums and golden-hour walks',
    bestFor: 'Art, romance, food',
    days: [
      [['09:00', 'Eiffel Tower', 'Champ de Mars'], ['12:30', 'Picnic by the Seine', 'Seine riverbank'], ['17:00', 'Montmartre and Sacre-Coeur', 'Montmartre']],
      [['09:30', 'The Louvre', 'Louvre'], ['13:00', 'Croissants and cafe stop', 'Tuileries'], ['18:00', 'Evening stroll and bridges', 'Ile de la Cite']],
      [['10:00', 'Palace of Versailles', 'Versailles'], ['15:30', 'Back to the city for pastries', 'Le Marais'], ['19:30', 'Bistro dinner', 'Latin Quarter']],
    ],
  },
  {
    id: 'rome', continent: 'europe', city: 'Rome', country: 'Italy', emoji: '🏛️',
    tagline: 'Ancient ruins around every corner',
    bestFor: 'History, pasta, walking',
    days: [
      [['09:00', 'Colosseum', 'Colosseum'], ['12:00', 'Roman Forum and Palatine Hill', 'Roman Forum'], ['19:00', 'Pasta dinner', 'Monti']],
      [['09:00', 'Vatican Museums and Sistine Chapel', 'Vatican City'], ['13:30', 'St. Peter’s Basilica', 'Vatican City'], ['18:00', 'Sunset on Janiculum Hill', 'Trastevere']],
      [['10:00', 'Pantheon', 'Centro Storico'], ['12:30', 'Gelato walk', 'Piazza Navona'], ['17:00', 'Trevi Fountain', 'Trevi']],
    ],
  },
  {
    id: 'new-york', continent: 'north-america', city: 'New York', country: 'United States', emoji: '🗽',
    tagline: 'The city that never sleeps',
    bestFor: 'City energy, food, shows',
    days: [
      [['09:00', 'Central Park walk', 'Central Park'], ['13:00', 'Museum visit', 'Upper East Side'], ['19:30', 'Broadway show', 'Times Square']],
      [['09:30', 'Statue of Liberty ferry', 'Battery Park'], ['13:00', 'Pizza slice lunch', 'Lower Manhattan'], ['17:00', 'Brooklyn Bridge at sunset', 'Brooklyn Bridge']],
      [['10:00', 'The High Line', 'Chelsea'], ['13:00', 'Chelsea Market lunch', 'Chelsea'], ['18:30', 'Rooftop views', 'Midtown']],
    ],
  },
  {
    id: 'rio', continent: 'south-america', city: 'Rio de Janeiro', country: 'Brazil', emoji: '🏖️',
    tagline: 'Beaches, mountains and samba',
    bestFor: 'Beaches, views, nightlife',
    days: [
      [['08:30', 'Christ the Redeemer', 'Corcovado'], ['13:00', 'Lunch with a view', 'Santa Teresa'], ['17:00', 'Sunset at Ipanema', 'Ipanema Beach']],
      [['09:00', 'Sugarloaf Mountain cable car', 'Urca'], ['13:00', 'Copacabana beach time', 'Copacabana'], ['20:00', 'Live samba night', 'Lapa']],
      [['09:30', 'Selaron Steps', 'Lapa'], ['12:00', 'Botanical Garden stroll', 'Jardim Botanico'], ['18:00', 'Caipirinha at sunset', 'Arpoador']],
    ],
  },
  {
    id: 'cape-town', continent: 'africa', city: 'Cape Town', country: 'South Africa', emoji: '⛰️',
    tagline: 'A mountain, two oceans and great wine',
    bestFor: 'Scenery, wine, adventure',
    days: [
      [['08:30', 'Table Mountain', 'Table Mountain'], ['13:00', 'Waterfront lunch', 'V&A Waterfront'], ['18:00', 'Sunset at Camps Bay', 'Camps Bay']],
      [['09:00', 'Cape Point scenic drive', 'Cape Peninsula'], ['12:30', 'Penguins at Boulders Beach', 'Simon’s Town'], ['18:30', 'Seafood dinner', 'Kalk Bay']],
      [['10:00', 'Wine tasting', 'Constantia'], ['14:00', 'Kirstenbosch Gardens', 'Kirstenbosch'], ['18:00', 'Colourful houses', 'Bo-Kaap']],
    ],
  },
  {
    id: 'marrakech', continent: 'africa', city: 'Marrakech', country: 'Morocco', emoji: '🕌',
    tagline: 'Souks, spices and rooftop sunsets',
    bestFor: 'Culture, shopping, food',
    days: [
      [['09:30', 'Bahia Palace', 'Medina'], ['12:30', 'Tagine lunch', 'Medina'], ['18:00', 'Jemaa el-Fnaa square at night', 'Jemaa el-Fnaa']],
      [['09:00', 'Jardin Majorelle', 'Gueliz'], ['13:00', 'Souk shopping', 'Medina souks'], ['17:30', 'Rooftop mint tea', 'Medina']],
      [['09:00', 'Day trip to the Atlas foothills', 'Atlas Mountains'], ['13:00', 'Berber village lunch', 'Imlil'], ['19:30', 'Hammam relaxation', 'Medina']],
    ],
  },
  {
    id: 'sydney', continent: 'oceania', city: 'Sydney', country: 'Australia', emoji: '🦘',
    tagline: 'Harbour views and beach days',
    bestFor: 'Beaches, coastal walks, cafes',
    days: [
      [['09:30', 'Sydney Opera House tour', 'Circular Quay'], ['13:00', 'Harbour ferry ride', 'Circular Quay'], ['18:30', 'Dinner in The Rocks', 'The Rocks']],
      [['09:00', 'Bondi to Coogee coastal walk', 'Bondi Beach'], ['13:00', 'Beach lunch and swim', 'Coogee'], ['17:30', 'Sunset drinks', 'Bondi']],
      [['10:00', 'Taronga Zoo', 'Mosman'], ['14:00', 'Royal Botanic Garden', 'Sydney CBD'], ['19:00', 'Darling Harbour dinner', 'Darling Harbour']],
    ],
  },
];

export function getDestination(id: string): Destination | undefined {
  return DESTINATIONS.find((destination) => destination.id === id);
}

export function getDestinationsFor(continent: ContinentId | 'all'): Destination[] {
  return continent === 'all' ? DESTINATIONS : DESTINATIONS.filter((destination) => destination.continent === continent);
}

export function getNightsLabel(destination: Destination): string {
  const days = destination.days.length;
  return `${days} days, ${days - 1} nights`;
}
