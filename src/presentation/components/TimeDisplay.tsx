// File: TimeDisplay.tsx — large monospace elapsed-time readout.
// Purpose: format elapsed ms via the domain layer; expose screen-reader label.

// Import: Text primitive.
import { Text } from 'react-native';
// Import: pure mm:ss.cs formatter.
import { formatTime } from '../../domain/stopwatch.ts';
// Import: time text styles.
import { timeStyles } from '../styles/timeDisplay.styles.ts';

// Component: renders formatTime(elapsed) with an accessible "Elapsed …" label.
export function TimeDisplay({ elapsed }: { elapsed: number }) {
  const label = formatTime(elapsed);
  return (
    <Text style={timeStyles.time} accessibilityLabel={`Elapsed ${label}`}>
      {label}
    </Text>
  );
}
