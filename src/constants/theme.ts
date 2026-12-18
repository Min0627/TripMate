// One place for colors, spacing, type and corner sizes, so the whole app looks consistent.
//
// A theme is a MODE (light or dark) plus an ACCENT color (indigo, ocean, ...). Every theme has
// the same list of color names, only the values differ. Screens never use a hex code directly:
// they ask for the current theme with useTheme() (see context/ThemeContext.tsx).
// To add an accent color, add one line to ACCENTS below.

import { Platform, ViewStyle } from 'react-native';

// ---------- The shape every theme must follow ----------

export interface Colors {
  background: string; // the page behind everything
  surface: string; // cards
  line: string; // thin borders and empty bar tracks
  ink: string; // main text
  muted: string; // secondary text
  dusk: string; // the main color: buttons, the trip header, active tab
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
  shadow: ViewStyle; // the soft shadow under cards (none in dark mode, where borders do the job)
}

// ---------- Light / dark, and the accent colors ----------

export type ThemeMode = 'light' | 'dark';

// Each accent has a strong version for light mode and a lighter one for dark mode,
// so text and buttons stay easy to read in both.
export const ACCENTS: { id: string; name: string; light: string; dark: string }[] = [
  { id: 'indigo', name: 'Indigo', light: '#4F46E5', dark: '#8E88FF' },
  { id: 'ocean', name: 'Ocean', light: '#0369A1', dark: '#38BDF8' },
  { id: 'emerald', name: 'Emerald', light: '#047857', dark: '#34D399' },
  { id: 'rose', name: 'Rose', light: '#E11D48', dark: '#FB7185' },
  { id: 'violet', name: 'Violet', light: '#7C3AED', dark: '#A78BFA' },
];

// "#4F46E5" + 0.1 -> "rgba(79, 70, 229, 0.1)"
function withAlpha(hex: string, alpha: number): string {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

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

const passportColors: PassportColors = {
  burgundy: '#5C1A2E',
  burgundyDeep: '#3F0F1E',
  accentText: '#5C1A2E',
  gold: '#D9B46C',
  goldSoft: 'rgba(217, 180, 108, 0.35)',
  goldWash: 'rgba(217, 180, 108, 0.18)',
  ...paper,
  ...stamps,
};

export function makeTheme(mode: ThemeMode, accentId: string): Theme {
  const accent = ACCENTS.find((item) => item.id === accentId) ?? ACCENTS[0];
  const dark = mode === 'dark';
  const main = dark ? accent.dark : accent.light;
  const soft = withAlpha(main, dark ? 0.18 : 0.1);

  return {
    id: `${mode}-${accent.id}`,
    name: `${dark ? 'Dark' : 'Light'} ${accent.name}`,
    isDark: dark,
    colors: {
      background: dark ? '#0D0E13' : '#F5F6FA',
      surface: dark ? '#171922' : '#FFFFFF',
      line: dark ? '#272B38' : '#E8EAF1',
      ink: dark ? '#F3F4F8' : '#12141D',
      muted: dark ? '#9AA1B2' : '#677084',
      dusk: main,
      accent: main,
      onDusk: dark ? '#0D0E13' : '#FFFFFF',
      onDuskSoft: dark ? 'rgba(13, 14, 19, 0.7)' : 'rgba(255, 255, 255, 0.78)',
      sun: '#FFC84A',
      coral: '#FF7A59',
      peach: '#FFB48A',
      lagoon: '#38BDF8',
      mint: '#34D399',
      lilac: soft, // selected chips and soft highlights
      berry: dark ? '#FB7185' : '#E11D48',
      duskLight: withAlpha(main, 0.55),
      duskDark: withAlpha(main, 0.9),
      snow: soft,
      tower: soft,
      successBg: dark ? 'rgba(52, 211, 153, 0.16)' : '#DCFCE7',
      successText: dark ? '#6EE7B7' : '#166534',
      soft,
    },
    tints: {
      mint: dark ? 'rgba(52, 211, 153, 0.14)' : '#E3F8EE',
      peach: dark ? 'rgba(255, 180, 138, 0.14)' : '#FFEFE3',
      lagoon: dark ? 'rgba(56, 189, 248, 0.14)' : '#E3F4FD',
    },
    passport: passportColors,
    shadow: dark ? {} : { boxShadow: '0 2px 12px rgba(18, 20, 29, 0.06)' },
  };
}

export const DEFAULT_THEME_ID = 'light-indigo';

// "light-indigo", "dark-rose"... Anything unknown (including the old theme names from
// earlier versions of the app) falls back to a sensible choice instead of crashing.
export function getThemeById(id: string): Theme {
  const match = /^(light|dark)-([a-z]+)$/.exec(id);
  if (match) return makeTheme(match[1] as ThemeMode, match[2]);
  const wasDark = ['midnight', 'noir', 'emerald'].includes(id);
  return makeTheme(wasDark ? 'dark' : 'light', 'indigo');
}

// ---------- Things that do NOT change with the theme ----------

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

// One calm family of corners: cards 20, buttons and inputs 16, small things 12.
export const radius = {
  sm: 12,
  md: 16,
  lg: 20,
  xl: 28,
};

// Text sizes. Big, confident titles; everything else quiet.
export const type = {
  largeTitle: { fontSize: 32, fontWeight: '800', letterSpacing: -0.8 },
  title: { fontSize: 22, fontWeight: '800', letterSpacing: -0.4 },
  headline: { fontSize: 17, fontWeight: '700' },
  body: { fontSize: 15, fontWeight: '500' },
  caption: { fontSize: 13, fontWeight: '600' },
} as const;

// A serif face for the passport stamps. These are the phone's built-in fonts,
// so we don't need to install anything.
export const fonts = {
  serif: Platform.select({ ios: 'Georgia', android: 'serif', default: 'Georgia, serif' }),
};

// Extra empty space at the bottom of scrolling screens, so the tab bar
// never covers the last item.
export const ISLAND_CLEARANCE = 96;
