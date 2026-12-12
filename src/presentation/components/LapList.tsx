import { Text, View } from 'react-native';
import { buildLaps, fastestLapIndex, formatTime } from '../../domain/stopwatch.ts';
import { lapStyles } from '../styles/lapList.styles.ts';

export function LapList({ totals }: { totals: number[] }) {
  const laps = buildLaps(totals);
  if (laps.length === 0) {
    return <Text style={lapStyles.empty}>Tap Lap while running to record a split</Text>;
  }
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
