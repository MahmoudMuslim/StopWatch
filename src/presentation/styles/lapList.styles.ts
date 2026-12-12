// File: lapList.styles.ts — styles for lap rows and the empty-state hint.
// Purpose: chip-like rows, monospace times, gold fastest-lap emphasis.

// Import: StyleSheet factory.
import { StyleSheet } from 'react-native';
// Import: palette + spacing tokens.
import { colors, space } from '../theme/tokens.ts';

// Styles: list container, lap rows, normal/fastest labels+times, empty hint.
export const lapStyles = StyleSheet.create({
  // Style: list container — top lg margin, xs gaps between rows.
  list: {
    marginTop: space.lg,
    gap: space.xs,
  },
  // Style: one lap chip — label left, time right, translucent fill, rounded.
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: '#FFFFFF0D',
  },
  // Style: normal lap label ("Lap 1") — muted 14px.
  label: {
    color: colors.muted,
    fontSize: 14,
  },
  // Style: fastest lap label ("Lap 2 ★ Best") — gold bold.
  fastestLabel: {
    color: colors.fastest,
    fontSize: 14,
    fontWeight: '700',
  },
  // Style: normal lap time — white monospace 14px.
  time: {
    color: colors.text,
    fontFamily: 'monospace',
    fontSize: 14,
  },
  // Style: fastest lap time — gold bold monospace.
  fastestTime: {
    color: colors.fastest,
    fontFamily: 'monospace',
    fontSize: 14,
    fontWeight: '700',
  },
  // Style: empty-state hint shown before any lap is recorded.
  empty: {
    marginTop: space.lg,
    color: colors.muted,
    fontSize: 13,
    textAlign: 'center',
  },
});
