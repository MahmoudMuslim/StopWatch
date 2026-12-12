import { StyleSheet } from 'react-native';
import { colors, space } from '../theme/tokens.ts';

export const screenStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  glowOne: {
    position: 'absolute',
    top: -120,
    right: -90,
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: colors.glowOne,
  },
  glowTwo: {
    position: 'absolute',
    bottom: -140,
    left: -100,
    width: 360,
    height: 360,
    borderRadius: 180,
    backgroundColor: colors.glowTwo,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: space.xl,
  },
});
