// File: StatusBadge.tsx — pill showing Ready / Running / Paused with colored dot.
// Purpose: instant state feedback above the timer icon.

// Import: Text and View primitives.
import { Text, View } from 'react-native';
// Import: status pill/dot styles.
import { statusStyles } from '../styles/status.styles.ts';

// Component: derives label + dot color from running flag and elapsed value.
export function StatusBadge({ running, elapsed }: { running: boolean; elapsed: number }) {
  // Label priority: Running beats Paused beats Ready.
  const label = running ? 'Running' : elapsed > 0 ? 'Paused' : 'Ready';
  // Dot color mirrors the label (green running, amber paused, gray ready).
  const dot = running ? statusStyles.running : label === 'Paused' ? statusStyles.paused : statusStyles.ready;

  return (
    <View style={statusStyles.pill}>
      <View style={[statusStyles.dot, dot]} />
      <Text style={statusStyles.label}>{label}</Text>
    </View>
  );
}
