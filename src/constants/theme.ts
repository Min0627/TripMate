// One place for colors, spacing and corner sizes, so the whole app looks consistent.
// Change a value here and every screen updates.
//
// The mood is "dreamy sunset": a misty lavender sky with coral, peach and lagoon accents.

import { Platform } from 'react-native';

export const colors = {
  background: '#F6F3FF', // misty lavender, the page behind everything
  surface: '#FFFFFF', // cards
  line: '#E6DFFA', // thin borders and empty bar tracks
  ink: '#2B2150', // main text (deep plum, softer than black)
  muted: '#6F6890', // secondary text
  dusk: '#5B4BC4', // the big boarding-pass card
  onDusk: '#FFFFFF', // text on top of dusk
  onDuskSoft: '#E5DCFF', // smaller text on top of dusk
  sun: '#FFD166', // the countdown number and small highlights
  coral: '#FF7F6E',
  peach: '#FFC9A8',
  lagoon: '#5FC9E6',
  mint: '#A6EBCB',
  lilac: '#CDBFFA',
  berry: '#D6336C', // "over budget" warning
};

// Soft tinted backgrounds for the quick-action buttons.
export const tints = {
  mint: '#DDF8EC',
  peach: '#FFE9DA',
  lagoon: '#DDF3FA',
};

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

// The passport look: deep burgundy leather, gold foil, ivory paper and inky stamps.
export const passport = {
  burgundy: '#5C1A2E',
  burgundyDeep: '#3F0F1E',
  gold: '#D9B46C',
  goldSoft: 'rgba(217, 180, 108, 0.35)',
  goldWash: 'rgba(217, 180, 108, 0.18)',
  ivory: '#F8F1E4',
  ivoryDim: 'rgba(248, 241, 228, 0.62)',
  paperLine: '#E5D7BB',
  paperRing: '#EDE2CB',
  inkMuted: '#8C7A5B', // faded writing on paper
  stampBurgundy: '#8A1F3C',
  stampNavy: '#2B3F8F',
  stampGreen: '#2F6B4F',
};

// A serif face for the passport pages. These are the phone's built-in fonts,
// so we don't need to install anything.
export const fonts = {
  serif: Platform.select({ ios: 'Georgia', android: 'serif', default: 'Georgia, serif' }),
};

// Extra empty space at the bottom of scrolling screens, so the floating island bar
// never covers the last item.
export const ISLAND_CLEARANCE = 124;
