// File: screen.styles.ts — styles for the full-screen shell behind the card.
// Purpose: light background, two soft glow circles, centered padded content.

// Import: StyleSheet factory.
import { StyleSheet } from 'react-native';
// Import: palette + spacing tokens.
import { colors, space } from '../theme/tokens.ts';

// Styles: screen background, glow decorations, and centered content area.
export const screenStyles = StyleSheet.create({
  // Style: root screen — fills the display with the light background color.
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  // Style: top-right ambient glow circle (partially off-screen, behind the card).
  glowOne: {
    position: 'absolute',
    top: -120,
    right: -90,
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: colors.glowOne,
  },
  // Style: bottom-left ambient glow circle (partially off-screen, behind the card).
  glowTwo: {
    position: 'absolute',
    bottom: -140,
    left: -100,
    width: 360,
    height: 360,
    borderRadius: 180,
    backgroundColor: colors.glowTwo,
  },
  // Style: content wrapper — centers the card vertically with xl page padding.
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: space.xl,
  },
});
