// File: stopwatchReducer.ts — single source of truth for stopwatch state transitions.
// Purpose: pure reducer so every start/pause/tick/lap/reset is testable without UI.

// Import: elapsedAt computes wall-clock elapsed time from a start timestamp.
import { elapsedAt } from '../domain/stopwatch.ts';

// Type: complete stopwatch state.
// - elapsed: accumulated milliseconds shown to the user.
// - running: whether the 16ms tick interval should advance elapsed.
// - laps: lap totals in ms (splits are derived in the domain layer).
// - startedAt: wall-clock timestamp of the current run segment (0 when paused).
// - savedAt: last mutation timestamp, used for persistence + restart recovery.
export type StopwatchState = {
  elapsed: number;
  running: boolean;
  laps: number[];
  startedAt: number;
  savedAt: number;
};

// Type: every action the UI/engine can dispatch. `now` is Date.now() at dispatch time.
export type StopwatchAction =
  | { type: 'START'; now: number }
  | { type: 'PAUSE'; now: number }
  | { type: 'TICK'; now: number }
  | { type: 'LAP'; now: number }
  | { type: 'UNDO_LAP'; now: number }
  | { type: 'RESET'; now: number };

// Constant: the pristine state — zero elapsed, not running, no laps.
export const initialState: StopwatchState = {
  elapsed: 0,
  running: false,
  laps: [],
  startedAt: 0,
  savedAt: 0,
};

// Function: applies an action and returns the next state (same reference when no-op).
export function reducer(state: StopwatchState, action: StopwatchAction): StopwatchState {
  switch (action.type) {
    // Action: START — begin/resume. Shift startedAt back by already-accumulated
    // elapsed so elapsedAt(startedAt, now) continues from the paused value.
    case 'START':
      if (state.running) return state;
      return { ...state, running: true, startedAt: action.now - state.elapsed, savedAt: action.now };
    // Action: PAUSE — freeze elapsed at the current value and stop ticking.
    case 'PAUSE':
      if (!state.running) return state;
      return {
        ...state,
        running: false,
        elapsed: elapsedAt(state.startedAt, action.now),
        startedAt: 0,
        savedAt: action.now,
      };
    // Action: TICK — advance elapsed while running (fired ~every 16ms by the engine).
    case 'TICK':
      if (!state.running) return state;
      return { ...state, elapsed: elapsedAt(state.startedAt, action.now), savedAt: action.now };
    // Action: LAP — append the current elapsed total as a new lap.
    case 'LAP':
      return { ...state, laps: [...state.laps, state.elapsed], savedAt: action.now };
    // Action: UNDO_LAP — remove the most recently recorded lap.
    case 'UNDO_LAP':
      return { ...state, laps: state.laps.slice(0, -1), savedAt: action.now };
    // Action: RESET — back to initial state, stamping savedAt for persistence.
    case 'RESET':
      return { ...initialState, savedAt: action.now };
  }
}
