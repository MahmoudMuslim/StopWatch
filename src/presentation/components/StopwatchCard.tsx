import { Text, View } from 'react-native';
import { useStopwatch } from '../../application/StopwatchContext.tsx';
import { cardStyles } from '../styles/card.styles.ts';
import { ControlButtons } from './ControlButtons.tsx';
import { LapList } from './LapList.tsx';
import { PulseRing } from './PulseRing.tsx';
import { StatusBadge } from './StatusBadge.tsx';
import { TimeDisplay } from './TimeDisplay.tsx';

export function StopwatchCard() {
  const { state, actions } = useStopwatch();

  return (
    <View style={cardStyles.card}>
      <Text style={cardStyles.title}>StopWatch</Text>
      <Text style={cardStyles.subtitle}>Every second counts</Text>
      <StatusBadge running={state.running} elapsed={state.elapsed} />
      <View style={cardStyles.iconWrap}>
        <PulseRing active={state.running} />
        <Text style={cardStyles.icon}>⏱️</Text>
      </View>
      <TimeDisplay elapsed={state.elapsed} />
      <ControlButtons
        running={state.running}
        canReset={state.running || state.elapsed > 0 || state.laps.length > 0}
        canUndo={state.laps.length > 0}
        onStart={actions.start}
        onPause={actions.pause}
        onReset={actions.reset}
        onLap={actions.lap}
        onUndoLap={actions.undoLap}
      />
      <LapList totals={state.laps} />
    </View>
  );
}
