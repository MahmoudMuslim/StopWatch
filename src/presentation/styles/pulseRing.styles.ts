import { StyleSheet } from 'react-native';
import { colors } from '../theme/tokens.ts';

export const pulseRingStyles = StyleSheet.create({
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
