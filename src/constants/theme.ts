// One place for colors, spacing and corner sizes, so the whole app looks consistent.
//
// Colors now come in several THEMES (Dreamy Lavender, Burgundy & Gold, ...). Every theme
// has the same list of color names, only the values differ. Screens never use a hex code
// directly: they ask for the current theme with useTheme() (see context/ThemeContext.tsx).
// To add a new theme, copy one block below, change the values and add it to "themes".

import { Platform } from 'react-native';

// ---------- The shape every theme must follow ----------

export interface Colors {
  background: string; // the page behind everything
  surface: string; // cards
  line: string; // thin borders and empty bar tracks
  ink: string; // main text
  muted: string; // secondary text
  dusk: string; // the big boarding-pass card and main buttons
  accent: string; // highlight color for text, outlines and selected items on normal cards
  onDusk: string; // text on top of dusk
  onDuskSoft: string; // smaller text on top of dusk
  sun: string; // the countdown number and small highlights
  coral: string;
  peach: string;
  lagoon: string;
  mint: string;
  lilac: string; // selected chips, avatar circle
  berry: string; // "over budget" warning
  duskLight: string; // lighter than dusk: far-away shapes on the card
  duskDark: string; // darker than dusk: close-up shapes on the card
  snow: string; // mountain snow cap
  tower: string; // the tower on the skyline
  successBg: string; // "happening now" pill
  successText: string;
  soft: string; // soft tinted note boxes
}

// Soft tinted backgrounds for the quick-action buttons.
export interface Tints {
  mint: string;
  peach: string;
  lagoon: string;
}

// The passport look: leather cover, gold foil, paper and inky stamps.
export interface PassportColors {
  burgundy: string; // the cover
  burgundyDeep: string; // the island bar
  accentText: string; // passport-colored text sitting on a normal card (the stats numbers)
  gold: string;
  goldSoft: string;
  goldWash: string;
  ivory: string; // paper, and text on the cover
  ivoryDim: string;
  paperLine: string;
  paperRing: string;
  inkMuted: string; // faded writing on paper
  stampBurgundy: string;
  stampNavy: string;
  stampGreen: string;
}

export interface Theme {
  id: string;
  name: string;
  isDark: boolean; // decides whether the phone's status bar icons are light or dark
  colors: Colors;
  tints: Tints;
  passport: PassportColors;
}

// ---------- The themes ----------

// Paper and ink colors that look the same in every theme (a passport is a passport).
const stamps = {
  stampBurgundy: '#8A1F3C',
  stampNavy: '#2B3F8F',
  stampGreen: '#2F6B4F',
};
const paper = {
  ivory: '#F8F1E4',
  ivoryDim: 'rgba(248, 241, 228, 0.62)',
  paperLine: '#E5D7BB',
  paperRing: '#EDE2CB',
  inkMuted: '#8C7A5B',
};

const dreamy: Theme = {
  id: 'dreamy',
  name: 'Dreamy Lavender',
  isDark: false,
  colors: {
    background: '#F6F3FF',
    surface: '#FFFFFF',
    line: '#E6DFFA',
    ink: '#2B2150',
    muted: '#6F6890',
    dusk: '#5B4BC4',
    accent: '#5B4BC4',
    onDusk: '#FFFFFF',
    onDuskSoft: '#E5DCFF',
    sun: '#FFD166',
    coral: '#FF7F6E',
    peach: '#FFC9A8',
    lagoon: '#5FC9E6',
    mint: '#A6EBCB',
    lilac: '#CDBFFA',
    berry: '#D6336C',
    duskLight: '#7D6FE3',
    duskDark: '#3B2C9B',
    snow: '#EDE8FF',
    tower: '#FFE2D6',
    successBg: '#CFF5E3',
    successText: '#14684A',
    soft: 'rgba(205, 191, 250, 0.35)',
  },
  tints: { mint: '#DDF8EC', peach: '#FFE9DA', lagoon: '#DDF3FA' },
  passport: {
    burgundy: '#5C1A2E',
    burgundyDeep: '#3F0F1E',
    accentText: '#5C1A2E',
    gold: '#D9B46C',
    goldSoft: 'rgba(217, 180, 108, 0.35)',
    goldWash: 'rgba(217, 180, 108, 0.18)',
    ...paper,
    ...stamps,
  },
};

const burgundy: Theme = {
  id: 'burgundy',
  name: 'Burgundy & Gold',
  isDark: false,
  colors: {
    background: '#FAF3EA',
    surface: '#FFFDF9',
    line: '#EADFCB',
    ink: '#2E1520',
    muted: '#7A6068',
    dusk: '#5C1A2E',
    accent: '#5C1A2E',
    onDusk: '#FBF3E6',
    onDuskSoft: '#EBD3CC',
    sun: '#E8C46E',
    coral: '#D9694F',
    peach: '#F2C9A5',
    lagoon: '#7FB7B0',
    mint: '#B7DDC4',
    lilac: '#E8CCCB',
    berry: '#C62D4E',
    duskLight: '#8A3A50',
    duskDark: '#3A0E1B',
    snow: '#F6E9D8',
    tower: '#F2D9A8',
    successBg: '#DDEFD9',
    successText: '#2F6B3A',
    soft: 'rgba(217, 180, 108, 0.22)',
  },
  tints: { mint: '#E4F2E6', peach: '#FBE8D5', lagoon: '#E1EEEA' },
  passport: {
    burgundy: '#5C1A2E',
    burgundyDeep: '#3F0F1E',
    accentText: '#5C1A2E',
    gold: '#D9B46C',
    goldSoft: 'rgba(217, 180, 108, 0.35)',
    goldWash: 'rgba(217, 180, 108, 0.18)',
    ...paper,
    ...stamps,
  },
};

const ocean: Theme = {
  id: 'ocean',
  name: 'Ocean Teal',
  isDark: false,
  colors: {
    background: '#EAF6F7',
    surface: '#FFFFFF',
    line: '#CFE6E8',
    ink: '#0E2F3A',
    muted: '#4F7480',
    dusk: '#0F6E7A',
    accent: '#0F6E7A',
    onDusk: '#FFFFFF',
    onDuskSoft: '#CDEFF2',
    sun: '#FFD166',
    coral: '#FF8A6B',
    peach: '#FFD3B0',
    lagoon: '#4FC3D9',
    mint: '#A6EBCB',
    lilac: '#BFE5EA',
    berry: '#D6336C',
    duskLight: '#3FA3B0',
    duskDark: '#094A53',
    snow: '#E6F7F8',
    tower: '#FFE2C8',
    successBg: '#CFF5E3',
    successText: '#14684A',
    soft: 'rgba(79, 195, 217, 0.2)',
  },
  tints: { mint: '#DDF8EC', peach: '#FFEBDD', lagoon: '#D9F1F6' },
  passport: {
    burgundy: '#0B4F58',
    burgundyDeep: '#063840',
    accentText: '#0B4F58',
    gold: '#E2C37E',
    goldSoft: 'rgba(226, 195, 126, 0.35)',
    goldWash: 'rgba(226, 195, 126, 0.18)',
    ...paper,
    ...stamps,
  },
};

const sunset: Theme = {
  id: 'sunset',
  name: 'Golden Sunset',
  isDark: false,
  colors: {
    background: '#FFF4EC',
    surface: '#FFFFFF',
    line: '#F5DFCF',
    ink: '#3A1F1A',
    muted: '#8A6A5E',
    dusk: '#C4461A',
    accent: '#C4461A',
    onDusk: '#FFFFFF',
    onDuskSoft: '#FFE3D2',
    sun: '#FFD166',
    coral: '#F26B5B',
    peach: '#FFC9A8',
    lagoon: '#6CC6D8',
    mint: '#B5E8CF',
    lilac: '#F9CDB8',
    berry: '#B0123F',
    duskLight: '#E9805A',
    duskDark: '#8F2E0F',
    snow: '#FFEDE0',
    tower: '#FFE9B8',
    successBg: '#D6F3E2',
    successText: '#14684A',
    soft: 'rgba(249, 205, 184, 0.4)',
  },
  tints: { mint: '#DDF4E8', peach: '#FFE6D2', lagoon: '#DDF1F6' },
  passport: {
    burgundy: '#6E2414',
    burgundyDeep: '#451508',
    accentText: '#6E2414',
    gold: '#F2C879',
    goldSoft: 'rgba(242, 200, 121, 0.35)',
    goldWash: 'rgba(242, 200, 121, 0.18)',
    ...paper,
    ...stamps,
  },
};

const midnight: Theme = {
  id: 'midnight',
  name: 'Midnight',
  isDark: true,
  colors: {
    background: '#14112B',
    surface: '#1F1A3D',
    line: '#352E66',
    ink: '#F1ECFF',
    muted: '#A9A2CC',
    dusk: '#5B4BC4',
    accent: '#A99BFF',
    onDusk: '#FFFFFF',
    onDuskSoft: '#E5DCFF',
    sun: '#FFD166',
    coral: '#FF7F6E',
    peach: '#7A3E5C',
    lagoon: '#5FC9E6',
    mint: '#3FB58A',
    lilac: '#3B3270',
    berry: '#FF5C8A',
    duskLight: '#7D6FE3',
    duskDark: '#3B2C9B',
    snow: '#EDE8FF',
    tower: '#FFE2D6',
    successBg: '#1D4A3A',
    successText: '#8FE3BE',
    soft: 'rgba(108, 92, 231, 0.25)',
  },
  tints: { mint: '#1B3A33', peach: '#3D2A3A', lagoon: '#1A3347' },
  passport: {
    burgundy: '#5C1A2E',
    burgundyDeep: '#3F0F1E',
    accentText: '#D9B46C',
    gold: '#D9B46C',
    goldSoft: 'rgba(217, 180, 108, 0.35)',
    goldWash: 'rgba(217, 180, 108, 0.18)',
    ...paper,
    ...stamps,
  },
};

const noir: Theme = {
  id: 'noir',
  name: 'Noir & Gold',
  isDark: true,
  colors: {
    background: '#0F0D0B',
    surface: '#1A1714',
    line: '#3A3126',
    ink: '#F5EBD7',
    muted: '#A99A80',
    dusk: '#80612A',
    accent: '#E0BC70',
    onDusk: '#FFF6E0',
    onDuskSoft: '#EBD9B0',
    sun: '#F0CD7A',
    coral: '#C9704F',
    peach: '#8A5A3C',
    lagoon: '#6FA39A',
    mint: '#4E8A6B',
    lilac: '#3A3024',
    berry: '#E5557A',
    duskLight: '#B08A45',
    duskDark: '#3D2C0F',
    snow: '#F3E6CB',
    tower: '#F0CD7A',
    successBg: '#24402F',
    successText: '#9BDDB0',
    soft: 'rgba(224, 188, 112, 0.14)',
  },
  tints: { mint: '#1E2B22', peach: '#33261B', lagoon: '#1C2B2A' },
  passport: {
    burgundy: '#2A2018',
    burgundyDeep: '#080605',
    accentText: '#E0BC70',
    gold: '#E0BC70',
    goldSoft: 'rgba(224, 188, 112, 0.4)',
    goldWash: 'rgba(224, 188, 112, 0.18)',
    ...paper,
    ...stamps,
  },
};

const emerald: Theme = {
  id: 'emerald',
  name: 'Emerald Night',
  isDark: true,
  colors: {
    background: '#0B1714',
    surface: '#12241F',
    line: '#25433A',
    ink: '#E9F5EE',
    muted: '#8FB5A6',
    dusk: '#0F6B52',
    accent: '#6FE0B5',
    onDusk: '#FFFFFF',
    onDuskSoft: '#CDEFE0',
    sun: '#F2D27A',
    coral: '#E88A6A',
    peach: '#5E4A3A',
    lagoon: '#4FC3D9',
    mint: '#3FB58A',
    lilac: '#1F4A3E',
    berry: '#FF6B8E',
    duskLight: '#2FA37F',
    duskDark: '#07402F',
    snow: '#E4F7EE',
    tower: '#F2D27A',
    successBg: '#1D4A3A',
    successText: '#8FE3BE',
    soft: 'rgba(111, 224, 181, 0.15)',
  },
  tints: { mint: '#16372E', peach: '#33291F', lagoon: '#173340' },
  passport: {
    burgundy: '#0F4D3B',
    burgundyDeep: '#06241B',
    accentText: '#D9B46C',
    gold: '#D9B46C',
    goldSoft: 'rgba(217, 180, 108, 0.35)',
    goldWash: 'rgba(217, 180, 108, 0.18)',
    ...paper,
    ...stamps,
  },
};

// All themes, in the order they appear on the Profile screen.
export const themes: Theme[] = [dreamy, burgundy, ocean, sunset, midnight, noir, emerald];
export const DEFAULT_THEME_ID = dreamy.id;

export function getThemeById(id: string): Theme {
  return themes.find((theme) => theme.id === id) ?? dreamy;
}

// ---------- Things that do NOT change with the theme ----------

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

// Different sizes on purpose: the biggest card is the roundest.
export const radius = {
  sm: 14,
  md: 20,
  lg: 26,
  xl: 34,
};

// A serif face for the passport pages. These are the phone's built-in fonts,
// so we don't need to install anything.
export const fonts = {
  serif: Platform.select({ ios: 'Georgia', android: 'serif', default: 'Georgia, serif' }),
};

// Extra empty space at the bottom of scrolling screens, so the floating island bar
// never covers the last item.
export const ISLAND_CLEARANCE = 124;
