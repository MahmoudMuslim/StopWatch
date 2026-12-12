// File: controls.styles.ts — styles for the control button row and pill buttons.
// Purpose: wrapping centered row, base pill/label, disabled overrides, action colors.

// Import: StyleSheet factory.
import { StyleSheet } from 'react-native';
// Import: palette, radii, and spacing tokens.
import { colors, radius, space } from '../theme/tokens.ts';

// Styles: row layout, button base/text, disabled states, per-action colors.
export const controlStyles = StyleSheet.create({
  // Style: button row — wraps to a second line on narrow screens, centered, sm gaps.
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: space.sm,
  },
  // Style: pill button base — min 96 wide, centered label, fully rounded.
  button: {
    minWidth: 96,
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: radius.pill,
  },
  // Style: button label — white semi-bold 15px.
  text: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
  },
  // Style: disabled button fill — translucent white overlay (overrides action color).
  disabled: {
    backgroundColor: colors.disabled,
  },
  // Style: disabled label — muted lavender instead of white.
  disabledText: {
    color: colors.muted,
  },
  // Style: Start button color (green).
  start: { backgroundColor: colors.start },
  // Style: Pause button color (blue).
  pause: { backgroundColor: colors.pause },
  // Style: Reset button color (gray).
  reset: { backgroundColor: colors.reset },
  // Style: Lap button color (indigo).
  lap: { backgroundColor: colors.lap },
  // Style: Undo button color (violet).
  undo: { backgroundColor: colors.undo },
});
