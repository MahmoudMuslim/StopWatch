// File: status.styles.ts — styles for the Ready/Running/Paused status pill.
// Purpose: translucent pill, colored dot, and label.

// Import: StyleSheet factory.
import { StyleSheet } from 'react-native';
// Import: palette, radii, and spacing tokens.
import { colors, radius, space } from '../theme/tokens.ts';

// Styles: pill container, dot base, label, and per-status dot colors.
export const statusStyles = StyleSheet.create({
  // Style: pill — centered row, xs gap, translucent white fill, fully rounded.
  pill: {
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
    marginTop: space.md,
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: radius.pill,
    backgroundColor: '#FFFFFF14',
  },
  // Style: dot base — 8px circle; color comes from ready/running/paused below.
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  // Style: status text — white bold 12px with slight letter spacing.
  label: {
    color: colors.text,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  // Style: dot color when idle/ready (gray).
  ready: { backgroundColor: colors.ready },
  // Style: dot color while running (green).
  running: { backgroundColor: colors.running },
  // Style: dot color when paused mid-run (amber).
  paused: { backgroundColor: colors.paused },
});
