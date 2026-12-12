// File: PulseRing.tsx — animated ring pulsing around the timer icon while running.
// Purpose: looping scale+opacity animation on the native driver (no JS-thread cost).

// Import: effect/memo hooks for the animation lifecycle.
import { useEffect, useMemo } from 'react';
// Import: Animated API from React Native (not React — avoids TS2305).
import { Animated } from 'react-native';
// Import: ring base styles.
import { pulseRingStyles } from '../styles/pulseRing.styles.ts';

// Component: expanding/fading ring loop when active; hidden (reset) when inactive.
export function PulseRing({ active }: { active: boolean }) {
  // Animated values created once via useMemo (useRef().current trips react-hooks/refs).
  const { scale, opacity } = useMemo(
    () => ({ scale: new Animated.Value(1), opacity: new Animated.Value(0) }),
    [],
  );

  // Effect: start/stop the loop with `active`; always stop on unmount.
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
