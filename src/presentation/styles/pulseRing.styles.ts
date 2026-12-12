// File: pulseRing.styles.ts — styles for the animated pulse ring around the icon.
// Purpose: base ring geometry; scale/opacity are animated in PulseRing.tsx.

// Import: StyleSheet factory.
import { StyleSheet } from 'react-native';
// Import: palette tokens (running-green border).
import { colors } from '../theme/tokens.ts';

// Styles: the single absolutely-positioned ring style.
export const pulseRingStyles = StyleSheet.create({
  // Style: 64px circle with 2px green border, initially transparent (opacity animated).
  ring: {
    position: 'absolute',
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    borderColor: colors.running,
    opacity: 0,
  },
});
