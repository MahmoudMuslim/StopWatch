// File: card.styles.ts — styles for the navy stopwatch card and its header/icon.
// Purpose: card surface + shadow, title/subtitle text, centered icon slot.

// Import: StyleSheet factory.
import { StyleSheet } from 'react-native';
// Import: palette, radii, and spacing tokens.
import { colors, radius, space } from '../theme/tokens.ts';

// Styles: card container, title, subtitle, and icon wrapper/icon.
export const cardStyles = StyleSheet.create({
  // Style: card surface — centered, max 420 wide, navy fill, rounded corners, drop shadow.
  card: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 420,
    padding: space.xl,
    borderRadius: radius.card,
    backgroundColor: colors.card,
    shadowColor: colors.cardShadow,
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.28,
    shadowRadius: 24,
    elevation: 12,
  },
  // Style: "StopWatch" title — bold white, slightly letter-spaced, centered.
  title: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: 0.6,
    textAlign: 'center',
  },
  // Style: subtitle tagline — small muted text under the title.
  subtitle: {
    marginTop: 4,
    color: colors.muted,
    fontSize: 13,
    textAlign: 'center',
  },
  // Style: 80×80 slot centering the timer icon (and its pulse ring, absolutely positioned).
  iconWrap: {
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    width: 80,
    height: 80,
    marginTop: space.sm,
  },
  // Style: the ⏱️ emoji icon itself.
  icon: {
    fontSize: 40,
    textAlign: 'center',
  },
});
