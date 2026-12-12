// File: tokens.ts — design tokens: single source for colors, radii, and spacing.
// Purpose: every stylesheet reads from here so the theme changes in one place.

// Constant: color palette — background/glows, navy card, button hues, status dots.
export const colors = {
  background: '#F4F5FA',
  glowOne: '#DDE0FF',
  glowTwo: '#DCF6EC',
  card: '#1E1A5A',
  cardShadow: '#0B0A2A',
  text: '#FFFFFF',
  muted: '#C7C5E0',
  start: '#1F9D55',
  pause: '#1595C4',
  reset: '#6B7280',
  lap: '#4F46E5',
  undo: '#8B5CF6',
  fastest: '#FFD166',
  ready: '#94A3B8',
  running: '#34D399',
  paused: '#FBBF24',
  disabled: '#FFFFFF22',
};

// Constant: corner radii — card rounding and fully-round pill buttons/badges.
export const radius = { card: 28, pill: 999 };

// Constant: spacing scale (xs→xl) used for padding/gaps/margins across stylesheets.
export const space = { xs: 6, sm: 10, md: 16, lg: 24, xl: 28 };
