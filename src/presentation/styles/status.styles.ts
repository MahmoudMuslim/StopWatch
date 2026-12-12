import { StyleSheet } from 'react-native';
import { colors, radius, space } from '../theme/tokens.ts';

export const statusStyles = StyleSheet.create({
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
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  label: {
    color: colors.text,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  ready: { backgroundColor: colors.ready },
  running: { backgroundColor: colors.running },
  paused: { backgroundColor: colors.paused },
});
