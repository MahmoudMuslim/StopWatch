// File: stopwatch.test.mjs — Node built-in tests for domain logic + reducer.
// Run with: node --test src/domain/stopwatch.test.mjs

// Import: strict assertions (deepEqual is strict, no type coercion).
import assert from 'node:assert/strict';
// Import: Node's built-in test runner API.
import test from 'node:test';
// Import: pure functions under test from the domain layer.
import { buildLaps, elapsedAt, fastestLapIndex, formatTime } from './stopwatch.ts';
// Import: reducer + initial state under test from the application layer.
import { initialState, reducer } from '../application/stopwatchReducer.ts';

// Test: formatTime renders mm:ss.cs, handles >59 minutes, and clamps negatives to zero.
test('formats milliseconds as mm:ss.cs', () => {
  assert.equal(formatTime(0), '00:00.00');
  assert.equal(formatTime(12_450), '00:12.45');
  assert.equal(formatTime(59_990), '00:59.99');
  assert.equal(formatTime(60_000), '01:00.00');
  assert.equal(formatTime(3_661_230), '61:01.23');
  assert.equal(formatTime(-5), '00:00.00');
});

// Test: buildLaps computes splits from totals; fastestLapIndex flags the min split.
test('laps carry total and split, fastest flagged', () => {
  const laps = buildLaps([5_000, 12_000, 14_000]);
  assert.deepEqual(laps, [
    { total: 5_000, split: 5_000 },
    { total: 12_000, split: 7_000 },
    { total: 14_000, split: 2_000 },
  ]);
  assert.equal(fastestLapIndex(laps), 2);
  assert.equal(fastestLapIndex(buildLaps([5_000])), -1);
});

// Test: full reducer lifecycle — start, tick, two laps, undo, pause, no-op tick, reset.
test('reducer starts, ticks, pauses, laps, undoes and resets', () => {
  let state = initialState;
  state = reducer(state, { type: 'START', now: 1_000 });
  state = reducer(state, { type: 'TICK', now: 3_450 });
  assert.equal(state.elapsed, 2_450);
  assert.equal(state.running, true);
  state = reducer(state, { type: 'LAP', now: 3_450 });
  state = reducer(state, { type: 'LAP', now: 5_000 });
  assert.deepEqual(state.laps, [2_450, 2_450]);
  state = reducer(state, { type: 'UNDO_LAP', now: 5_100 });
  assert.deepEqual(state.laps, [2_450]);
  state = reducer(state, { type: 'PAUSE', now: 6_000 });
  assert.equal(state.running, false);
  assert.equal(state.elapsed, elapsedAt(1_000, 6_000));
  assert.equal(reducer(state, { type: 'TICK', now: 9_000 }), state);
  state = reducer(state, { type: 'RESET', now: 9_000 });
  assert.deepEqual(state, { ...initialState, savedAt: 9_000 });
});
