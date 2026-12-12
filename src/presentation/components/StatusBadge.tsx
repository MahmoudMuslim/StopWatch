import { Text, View } from 'react-native';
import { statusStyles } from '../styles/status.styles.ts';

export function StatusBadge({ running, elapsed }: { running: boolean; elapsed: number }) {
  const label = running ? 'Running' : elapsed > 0 ? 'Paused' : 'Ready';
  const dot = running ? statusStyles.running : label === 'Paused' ? statusStyles.paused : statusStyles.ready;

  return (
    <View style={statusStyles.pill}>
      <View style={[statusStyles.dot, dot]} />
      <Text style={statusStyles.label}>{label}</Text>
    </View>
  );
}
