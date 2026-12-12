import * as Haptics from 'expo-haptics';
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import { useEffect, useMemo, useReducer, useRef } from 'react';
import { elapsedAt } from '../domain/stopwatch.ts';
import { loadState, saveState } from '../infrastructure/storage.ts';
import { initialState, reducer, type StopwatchState } from './stopwatchReducer.ts';

const WAKE_TAG = 'stopwatch';
const SAVE_INTERVAL_MS = 1000;

export type StopwatchActions = {
  start: () => void;
  pause: () => void;
  reset: () => void;
  lap: () => void;
  undoLap: () => void;
};

export type StopwatchVm = { state: StopwatchState; actions: StopwatchActions };

function createInitialState(): StopwatchState {
  const saved = loadState();
  if (!saved) return initialState;
  const elapsed = saved.running
    ? elapsedAt(saved.savedAt, Date.now(), saved.elapsed)
    : saved.elapsed;
  return { ...saved, elapsed };
}

export function useStopwatchEngine(): StopwatchVm {
  const [state, dispatch] = useReducer(reducer, initialState, createInitialState);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const stateRef = useRef(state);
  const lastSaveRef = useRef(0);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  useEffect(() => {
    if (!state.running) return;
    intervalRef.current = setInterval(() => dispatch({ type: 'TICK', now: Date.now() }), 16);
    return () => {
      if (intervalRef.current !== null) clearInterval(intervalRef.current);
      intervalRef.current = null;
    };
  }, [state.running]);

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

  useEffect(() => {
    const now = Date.now();
    if (state.running && now - lastSaveRef.current < SAVE_INTERVAL_MS) return;
    saveState({ ...stateRef.current, savedAt: now });
    lastSaveRef.current = now;
  }, [state]);

  const actions = useMemo<StopwatchActions>(
    () => ({
      start: () => {
        void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        dispatch({ type: 'START', now: Date.now() });
      },
      pause: () => {
        void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        dispatch({ type: 'PAUSE', now: Date.now() });
      },
      reset: () => {
        void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
        dispatch({ type: 'RESET', now: Date.now() });
      },
      lap: () => {
        void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
        dispatch({ type: 'LAP', now: Date.now() });
      },
      undoLap: () => {
        void Haptics.selectionAsync();
        dispatch({ type: 'UNDO_LAP', now: Date.now() });
      },
    }),
    [],
  );

  return useMemo(() => ({ state, actions }), [state, actions]);
}
