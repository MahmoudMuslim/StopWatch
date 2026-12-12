// File: StopwatchCard.tsx — composes the whole stopwatch UI inside the navy card.
// Purpose: reads state/actions from context and wires them to child components.

// Import: Text and View primitives.
import { Text, View } from 'react-native';
// Import: context hook exposing { state, actions }.
import { useStopwatch } from '../../application/StopwatchContext.tsx';
// Import: card-specific styles.
import { cardStyles } from '../styles/card.styles.ts';
// Import: Start/Pause/Reset/Lap/Undo button row.
import { ControlButtons } from './ControlButtons.tsx';
// Import: lap list (or empty-state hint).
import { LapList } from './LapList.tsx';
// Import: animated ring shown while running.
import { PulseRing } from './PulseRing.tsx';
// Import: Ready/Running/Paused status pill.
import { StatusBadge } from './StatusBadge.tsx';
// Import: large mm:ss.cs time readout.
import { TimeDisplay } from './TimeDisplay.tsx';

// Component: the card — title, subtitle, status, icon+pulse, time, controls, laps.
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
