// File: timeDisplay.styles.ts — styles for the large elapsed-time readout.
// Purpose: big monospace digits so mm:ss.cs never jitters while ticking.

// Import: StyleSheet factory.
import { StyleSheet } from 'react-native';
// Import: palette + spacing tokens.
import { colors, space } from '../theme/tokens.ts';

// Styles: the single `time` text style.
export const timeStyles = StyleSheet.create({
  // Style: 52px bold monospace white text, centered, generous vertical margin (xl).
  time: {
    marginVertical: space.xl,
    color: colors.text,
    fontFamily: 'monospace',
    fontSize: 52,
    fontWeight: '700',
    textAlign: 'center',
  },
});
