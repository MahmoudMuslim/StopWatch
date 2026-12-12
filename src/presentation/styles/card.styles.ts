import { StyleSheet } from 'react-native';
import { colors, radius, space } from '../theme/tokens.ts';

export const cardStyles = StyleSheet.create({
  card: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 420,
    padding: space.xl,
    borderRadius: radius.card,
    backgroundColor: colors.card,
    shadowColor: colors.cardShadow,
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.28,
    shadowRadius: 24,
    elevation: 12,
  },
  title: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: 0.6,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 4,
    color: colors.muted,
    fontSize: 13,
    textAlign: 'center',
  },
  iconWrap: {
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    width: 80,
    height: 80,
    marginTop: space.sm,
  },
  icon: {
    fontSize: 40,
    textAlign: 'center',
  },
});
