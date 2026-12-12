import { elapsedAt } from '../domain/stopwatch.ts';

export type StopwatchState = {
  elapsed: number;
  running: boolean;
  laps: number[];
  startedAt: number;
  savedAt: number;
};

export type StopwatchAction =
  | { type: 'START'; now: number }
  | { type: 'PAUSE'; now: number }
  | { type: 'TICK'; now: number }
  | { type: 'LAP'; now: number }
  | { type: 'UNDO_LAP'; now: number }
  | { type: 'RESET'; now: number };

export const initialState: StopwatchState = {
  elapsed: 0,
  running: false,
  laps: [],
  startedAt: 0,
  savedAt: 0,
};

export function reducer(state: StopwatchState, action: StopwatchAction): StopwatchState {
  switch (action.type) {
    case 'START':
      if (state.running) return state;
      return { ...state, running: true, startedAt: action.now - state.elapsed, savedAt: action.now };
    case 'PAUSE':
      if (!state.running) return state;
      return {
        ...state,
        running: false,
        elapsed: elapsedAt(state.startedAt, action.now),
        startedAt: 0,
        savedAt: action.now,
      };
    case 'TICK':
      if (!state.running) return state;
      return { ...state, elapsed: elapsedAt(state.startedAt, action.now), savedAt: action.now };
    case 'LAP':
      return { ...state, laps: [...state.laps, state.elapsed], savedAt: action.now };
    case 'UNDO_LAP':
      return { ...state, laps: state.laps.slice(0, -1), savedAt: action.now };
    case 'RESET':
      return { ...initialState, savedAt: action.now };
  }
}
