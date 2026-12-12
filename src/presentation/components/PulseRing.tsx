import { useEffect, useMemo } from 'react';
import { Animated } from 'react-native';
import { pulseRingStyles } from '../styles/pulseRing.styles.ts';

export function PulseRing({ active }: { active: boolean }) {
  const { scale, opacity } = useMemo(
    () => ({ scale: new Animated.Value(1), opacity: new Animated.Value(0) }),
    [],
  );

  useEffect(() => {
    if (!active) {
      scale.setValue(1);
      opacity.setValue(0);
      return;
    }
    const loop = Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(scale, { toValue: 1.6, duration: 1200, useNativeDriver: true }),
          Animated.timing(opacity, { toValue: 0.45, duration: 1200, useNativeDriver: true }),
        ]),
        Animated.parallel([
          Animated.timing(scale, { toValue: 1, duration: 600, useNativeDriver: true }),
          Animated.timing(opacity, { toValue: 0, duration: 600, useNativeDriver: true }),
        ]),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [active, scale, opacity]);

  return <Animated.View style={[pulseRingStyles.ring, { transform: [{ scale }], opacity }]} />;
}
