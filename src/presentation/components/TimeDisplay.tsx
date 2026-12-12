import { Text } from 'react-native';
import { formatTime } from '../../domain/stopwatch.ts';
import { timeStyles } from '../styles/timeDisplay.styles.ts';

export function TimeDisplay({ elapsed }: { elapsed: number }) {
  const label = formatTime(elapsed);
  return (
    <Text style={timeStyles.time} accessibilityLabel={`Elapsed ${label}`}>
      {label}
    </Text>
  );
}
