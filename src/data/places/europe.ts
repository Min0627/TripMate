import { place } from './types';

export const EUROPE = [
  place('Paris', 'France', 'europe', '🗼', 'EUR', 'Museums, cafes, bakeries and the most famous tower in the world', 'April to June, September to October', 3, 'Croissants, baguette sandwiches, crepes, steak frites', [
    ['Eiffel Tower', 'Views', 'Go up for the view, or watch it sparkle on the hour after dark.'],
    ['Louvre Museum', 'Culture', 'Huge: pick a few rooms. Book a time slot online.'],
    ['Montmartre and Sacré-Cœur', 'Sights', 'A hilltop village with artists’ squares and a white basilica.'],
    ['Seine river walk', 'Sights', 'Stroll the banks, past bookstalls and Notre-Dame.'],
    ['Palace of Versailles', 'Culture', 'A day trip to the royal palace and its gardens.'],
  ]),
  place('London', 'United Kingdom', 'europe', '🎡', 'GBP', 'Royal sights, free museums and pubs', 'May to September', 3, 'Fish and chips, Sunday roast, afternoon tea', [
    ['Tower of London', 'Culture', 'A 900-year-old fortress that holds the Crown Jewels.'],
    ['British Museum', 'Culture', 'Free entry and millions of objects from around the world.'],
    ['Buckingham Palace and St James’s Park', 'Sights', 'A pretty park walk to the palace.'],
    ['Borough Market', 'Food', 'A food market that has been trading for centuries.'],
    ['West End show', 'Fun', 'Musicals and plays. Same-day tickets can be cheaper.'],
  ]),
  place('Rome', 'Italy', 'europe', '🏛️', 'EUR', 'Ancient ruins, fountains, pasta and gelato on every corner', 'April to May, September to October', 2, 'Carbonara, cacio e pepe, pizza al taglio, gelato', [
    ['Colosseum and Roman Forum', 'Culture', 'Ancient Rome’s arena and the ruins around it. Book skip-the-line.'],
    ['Vatican Museums and St Peter’s', 'Culture', 'The Sistine Chapel and the largest church in the world.'],
    ['Trevi Fountain and Pantheon', 'Sights', 'Walk between them early in the morning to avoid crowds.'],
    ['Trastevere', 'Food', 'A lively neighbourhood for dinner on cobbled streets.'],
  ]),
  place('Venice', 'Italy', 'europe', '🚤', 'EUR', 'A city of canals with no cars', 'April to June, September', 3, 'Cicchetti, seafood risotto, tiramisu', [
    ['St Mark’s Square and Basilica', 'Sights', 'The main square and golden mosaic church.'],
    ['Grand Canal by vaporetto', 'Sights', 'The water bus is the cheap way to see the palaces.'],
    ['Burano and Murano', 'Culture', 'Colourful lace-making island and glass-blowing island.'],
    ['Rialto Market', 'Food', 'A morning market, then cicchetti bars in the lanes.'],
  ]),
  place('Barcelona', 'Spain', 'europe', '🏖️', 'EUR', 'Gaudí buildings, beaches and late dinners', 'May to June, September', 2, 'Tapas, paella, patatas bravas, churros', [
    ['Sagrada Família', 'Culture', 'Gaudí’s unfinished basilica. Book tickets ahead.'],
    ['Park Güell', 'Sights', 'A colourful hillside park with city views.'],
    ['Gothic Quarter and La Boqueria', 'Culture', 'Medieval lanes and a famous food market.'],
    ['Barceloneta Beach', 'Nature', 'City beach with seafood restaurants nearby.'],
  ]),
  place('Madrid', 'Spain', 'europe', '🎨', 'EUR', 'Art museums, parks and nightlife that starts late', 'April to June, September to October', 2, 'Churros con chocolate, bocadillo de calamares, cocido', [
    ['Prado Museum', 'Culture', 'Goya, Velázquez and many great Spanish painters.'],
    ['Retiro Park', 'Nature', 'A big park with a lake and a glass palace.'],
    ['Royal Palace', 'Sights', 'One of Europe’s largest royal palaces.'],
    ['Mercado de San Miguel', 'Food', 'A covered market for tapas and wine.'],
  ]),
  place('Lisbon', 'Portugal', 'europe', '🚋', 'EUR', 'Hilly, sunny, tiled and great value for Western Europe', 'March to June, September to October', 2, 'Pastel de nata, grilled sardines, bacalhau', [
    ['Tram 28', 'Fun', 'A vintage tram through the old hilly neighbourhoods.'],
    ['Belém Tower and Jerónimos Monastery', 'Culture', 'Riverside landmarks. Try pastéis at the famous bakery nearby.'],
    ['Alfama and miradouros', 'Views', 'Old streets and viewpoints with red rooftops.'],
    ['Sintra day trip', 'Sights', 'Fairytale palaces in forested hills, 40 minutes by train.'],
  ]),
  place('Amsterdam', 'Netherlands', 'europe', '🚲', 'EUR', 'Canals, bikes, museums and tulips in spring', 'April to May, September', 3, 'Stroopwafels, herring, Dutch pancakes, bitterballen', [
    ['Anne Frank House', 'Culture', 'Book weeks ahead; tickets sell out.'],
    ['Rijksmuseum and Van Gogh Museum', 'Culture', 'Rembrandt, Vermeer and Van Gogh.'],
    ['Canal cruise', 'Sights', 'See the canal houses from the water.'],
    ['Keukenhof tulip gardens', 'Nature', 'Open only for about two months in spring.'],
  ]),
  place('Prague', 'Czechia', 'europe', '🏰', 'CZK', 'A fairytale old town with castles, beer and low prices', 'April to June, September', 1, 'Trdelník, svíčková, goulash, Czech beer', [
    ['Prague Castle', 'Sights', 'The largest ancient castle complex in the world.'],
    ['Charles Bridge at sunrise', 'Views', 'Quiet and photogenic before the crowds arrive.'],
    ['Old Town Square and Astronomical Clock', 'Culture', 'Watch the clock on the hour.'],
    ['Petřín Hill', 'Views', 'A park with a little lookout tower.'],
  ]),
  place('Vienna', 'Austria', 'europe', '🎻', 'EUR', 'Imperial palaces, coffee houses and classical music', 'April to June, September to December', 2, 'Wiener schnitzel, Sachertorte, apple strudel', [
    ['Schönbrunn Palace', 'Culture', 'The imperial summer palace with big gardens.'],
    ['Historic coffee house', 'Food', 'Linger for hours over coffee and cake at Café Central or Sperl.'],
    ['Belvedere', 'Culture', 'Home of Klimt’s “The Kiss”.'],
    ['Evening at the opera', 'Fun', 'Standing tickets at the State Opera are cheap.'],
  ]),
  place('Berlin', 'Germany', 'europe', '🧱', 'EUR', 'Powerful history, street art and a legendary nightlife', 'May to September', 2, 'Currywurst, döner kebab, pretzels', [
    ['Berlin Wall Memorial and East Side Gallery', 'Culture', 'Remains of the Wall, and 1.3 km of murals.'],
    ['Brandenburg Gate and the Reichstag dome', 'Sights', 'The dome is free but needs registration ahead.'],
    ['Museum Island', 'Culture', 'Five major museums on one small island.'],
    ['Markthalle Neun', 'Food', 'A market hall with street food nights.'],
  ]),
  place('Santorini', 'Greece', 'europe', '🏝️', 'EUR', 'White villages on a volcanic cliff above a deep blue sea', 'May to June, September to October', 3, 'Fava, tomato fritters, fresh seafood, Assyrtiko wine', [
    ['Oia sunset', 'Views', 'The best-known sunset spot. Arrive early to find space.'],
    ['Fira to Oia hike', 'Nature', 'A scenic clifftop walk of around 10 km.'],
    ['Volcano and hot springs boat trip', 'Nature', 'Walk the crater then swim at the hot springs.'],
    ['Red Beach and Akrotiri', 'Culture', 'A red cliff beach and a Bronze Age ruin town.'],
  ]),
  place('Athens', 'Greece', 'europe', '🏛️', 'EUR', 'The Acropolis, old neighbourhoods and island ferries', 'April to June, September to October', 2, 'Souvlaki, moussaka, Greek salad, loukoumades', [
    ['The Acropolis and Parthenon', 'Culture', 'Go at opening time to beat the heat and crowds.'],
    ['Ancient Agora', 'Culture', 'The old marketplace and the best-kept ancient temple.'],
    ['Plaka and Monastiraki', 'Fun', 'Lanes of cafes, shops and a flea market.'],
    ['Day trip to Cape Sounion', 'Views', 'A clifftop temple of Poseidon at sunset.'],
  ]),
  place('Zurich & Interlaken', 'Switzerland', 'europe', '🏔️', 'CHF', 'Lakes, trains and Alpine mountain views', 'June to September, December to March', 3, 'Cheese fondue, rösti, Swiss chocolate', [
    ['Jungfraujoch', 'Views', 'A train up to “the top of Europe”. Weather-dependent.'],
    ['Lake Brienz and Lauterbrunnen Valley', 'Nature', 'A valley with 70 waterfalls.'],
    ['Zurich old town and lake', 'Sights', 'Swim or stroll beside the lake in summer.'],
    ['Scenic train rides', 'Fun', 'The Glacier Express and GoldenPass lines.'],
  ]),
  place('Reykjavik', 'Iceland', 'europe', '🌌', 'ISK', 'Waterfalls, geysers, hot springs and northern lights', 'June to August for midnight sun, October to March for aurora', 3, 'Lamb soup, fresh fish, skyr, hot dogs', [
    ['Golden Circle', 'Nature', 'Þingvellir, Geysir and Gullfoss on a day loop.'],
    ['Blue Lagoon or a local hot spring', 'Fun', 'Book the Blue Lagoon ahead; local pools cost less.'],
    ['South Coast waterfalls', 'Nature', 'Seljalandsfoss, Skógafoss and the black sand beach.'],
    ['Northern lights tour', 'Views', 'Best on dark, clear nights from autumn to early spring.'],
  ]),
];
