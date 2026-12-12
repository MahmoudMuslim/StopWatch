// File: LapList.tsx — recorded laps with total + split times and fastest-lap highlight.
// Purpose: derive splits/fastest via domain helpers; show hint when no laps exist yet.

// Import: Text and View primitives.
import { Text, View } from 'react-native';
// Import: domain helpers to build laps, find fastest, and format times.
import { buildLaps, fastestLapIndex, formatTime } from '../../domain/stopwatch.ts';
// Import: lap row styles.
import { lapStyles } from '../styles/lapList.styles.ts';

// Component: renders one chip row per lap: "Lap N ★ Best — total (+split)".
export function LapList({ totals }: { totals: number[] }) {
  // Derive { total, split } pairs from raw recorded totals.
  const laps = buildLaps(totals);
  // Empty state: hint text instead of an empty list.
  if (laps.length === 0) {
    return <Text style={lapStyles.empty}>Tap Lap while running to record a split</Text>;
  }
  // Index of the fastest split (-1 until at least 2 laps exist).
  const fastest = fastestLapIndex(laps);

  return (
    <View style={lapStyles.list}>
      {laps.map((lap, index) => {
        const isFastest = index === fastest;
        return (
          <View style={lapStyles.row} key={index}>
            <Text style={isFastest ? lapStyles.fastestLabel : lapStyles.label}>
              Lap {index + 1}
              {isFastest ? ' ★ Best' : ''}
            </Text>
            <Text style={isFastest ? lapStyles.fastestTime : lapStyles.time}>
              {formatTime(lap.total)} (+{formatTime(lap.split)})
            </Text>
          </View>
        );
      })}
    </View>
  );
}
