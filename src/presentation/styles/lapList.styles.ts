import { StyleSheet } from 'react-native';
import { colors, space } from '../theme/tokens.ts';

export const lapStyles = StyleSheet.create({
  list: {
    marginTop: space.lg,
    gap: space.xs,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: '#FFFFFF0D',
  },
  label: {
    color: colors.muted,
    fontSize: 14,
  },
  fastestLabel: {
    color: colors.fastest,
    fontSize: 14,
    fontWeight: '700',
  },
  time: {
    color: colors.text,
    fontFamily: 'monospace',
    fontSize: 14,
  },
  fastestTime: {
    color: colors.fastest,
    fontFamily: 'monospace',
    fontSize: 14,
    fontWeight: '700',
  },
  empty: {
    marginTop: space.lg,
    color: colors.muted,
    fontSize: 13,
    textAlign: 'center',
  },
});
