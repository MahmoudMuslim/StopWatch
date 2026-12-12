import { StyleSheet } from 'react-native';
import { colors, radius, space } from '../theme/tokens.ts';

export const controlStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: space.sm,
  },
  button: {
    minWidth: 96,
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: radius.pill,
  },
  text: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
  },
  disabled: {
    backgroundColor: colors.disabled,
  },
  disabledText: {
    color: colors.muted,
  },
  start: { backgroundColor: colors.start },
  pause: { backgroundColor: colors.pause },
  reset: { backgroundColor: colors.reset },
  lap: { backgroundColor: colors.lap },
  undo: { backgroundColor: colors.undo },
});
