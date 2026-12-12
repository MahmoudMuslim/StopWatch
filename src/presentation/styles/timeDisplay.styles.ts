import { StyleSheet } from 'react-native';
import { colors, space } from '../theme/tokens.ts';

export const timeStyles = StyleSheet.create({
  time: {
    marginVertical: space.xl,
    color: colors.text,
    fontFamily: 'monospace',
    fontSize: 52,
    fontWeight: '700',
    textAlign: 'center',
  },
});
