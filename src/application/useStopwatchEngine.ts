// File: useStopwatchEngine.ts — runtime engine: reducer + tick interval + persistence + haptics.
// Purpose: owns all side effects; components only read state and call actions.

// Import: haptic feedback on button presses.
import * as Haptics from 'expo-haptics';
// Import: keep the screen awake while timing is running.
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
// Import: React hooks used by the engine.
import { useEffect, useMemo, useReducer, useRef } from 'react';
// Import: wall-clock elapsed calculation for restart/background recovery.
import { elapsedAt } from '../domain/stopwatch.ts';
// Import: synchronous load/save of persisted state.
import { loadState, saveState } from '../infrastructure/storage.ts';
// Import: reducer, initial state, and state type.
import { initialState, reducer, type StopwatchState } from './stopwatchReducer.ts';

// Constant: tag identifying this app's keep-awake request (allows clean release later).
const WAKE_TAG = 'stopwatch';
// Constant: while running, persist at most once per second (not on every 16ms tick).
const SAVE_INTERVAL_MS = 1000;

// Type: user-facing actions exposed by the engine (each pairs a haptic + dispatch).
export type StopwatchActions = {
  start: () => void;
  pause: () => void;
  reset: () => void;
  lap: () => void;
  undoLap: () => void;
};

// Type: the view-model consumed by StopwatchContext and, ultimately, the UI.
export type StopwatchVm = { state: StopwatchState; actions: StopwatchActions };

// Function: builds initial state from storage, advancing elapsed if it was left running.
function createInitialState(): StopwatchState {
  const saved = loadState();
  if (!saved) return initialState;
  // If the app closed while running, count the time that passed in between.
  const elapsed = saved.running
    ? elapsedAt(saved.savedAt, Date.now(), saved.elapsed)
    : saved.elapsed;
  return { ...saved, elapsed };
}

// Hook: creates the stopwatch store and wires interval, keep-awake, and saving effects.
export function useStopwatchEngine(): StopwatchVm {
  // State: reducer store, lazily initialized (synchronously) from persisted state.
  const [state, dispatch] = useReducer(reducer, initialState, createInitialState);
  // Ref: holds the interval id so cleanup can clear exactly this interval.
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  // Ref: latest state snapshot for the save effect (avoids stale closures).
  const stateRef = useRef(state);
  // Ref: timestamp of the last persistence write, for 1s throttling while running.
  const lastSaveRef = useRef(0);

  // Effect: mirror latest state into stateRef on every change.
  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  // Effect: while running, dispatch TICK ~every 16ms; always clear interval on cleanup.
  useEffect(() => {
    if (!state.running) return;
    intervalRef.current = setInterval(() => dispatch({ type: 'TICK', now: Date.now() }), 16);
    return () => {
      if (intervalRef.current !== null) clearInterval(intervalRef.current);
      intervalRef.current = null;
    };
  }, [state.running]);

  // Effect: keep the screen awake only while running; release it otherwise/on unmount.
  useEffect(() => {
    if (!state.running) {
      void deactivateKeepAwake(WAKE_TAG);
      return;
    }
    void activateKeepAwakeAsync(WAKE_TAG);
    return () => {
      void deactivateKeepAwake(WAKE_TAG);
    };
  }, [state.running]);

  // Effect: persist state — throttled to 1s while running, immediately when paused/idle.
  useEffect(() => {
    const now = Date.now();
    if (state.running && now - lastSaveRef.current < SAVE_INTERVAL_MS) return;
    saveState({ ...stateRef.current, savedAt: now });
    lastSaveRef.current = now;
  }, [state]);

  // Actions: stable callbacks (created once) — haptic feedback + reducer dispatch.
  const actions = useMemo<StopwatchActions>(
    () => ({
      // Action: START with a medium tap.
      start: () => {
        void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        dispatch({ type: 'START', now: Date.now() });
      },
      // Action: PAUSE with a light tap.
      pause: () => {
        void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        dispatch({ type: 'PAUSE', now: Date.now() });
      },
      // Action: RESET with a warning notification buzz.
      reset: () => {
        void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
        dispatch({ type: 'RESET', now: Date.now() });
      },
      // Action: LAP with a heavy tap so laps feel distinct from start/pause.
      lap: () => {
        void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
        dispatch({ type: 'LAP', now: Date.now() });
      },
      // Action: UNDO_LAP with a subtle selection tick.
      undoLap: () => {
        void Haptics.selectionAsync();
        dispatch({ type: 'UNDO_LAP', now: Date.now() });
      },
    }),
    [],
  );

  // Return: memoized view-model so context consumers re-render only on state changes.
  return useMemo(() => ({ state, actions }), [state, actions]);
}
