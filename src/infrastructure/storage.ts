import Storage from 'expo-sqlite/kv-store';
import type { StopwatchState } from '../application/stopwatchReducer.ts';

const KEY = 'stopwatch.state.v1';

export function loadState(): StopwatchState | null {
  try {
    const raw = Storage.getItemSync(KEY);
    if (!raw) return null;
    const value = JSON.parse(raw) as Partial<StopwatchState>;
    if (
      typeof value.elapsed !== 'number' ||
      !Number.isFinite(value.elapsed) ||
      typeof value.running !== 'boolean' ||
      typeof value.savedAt !== 'number' ||
      !Array.isArray(value.laps)
    ) {
      return null;
    }
    return {
      elapsed: Math.max(0, value.elapsed),
      running: value.running,
      laps: value.laps.filter(
        (lap): lap is number => typeof lap === 'number' && Number.isFinite(lap),
      ),
      startedAt: typeof value.startedAt === 'number' ? value.startedAt : 0,
      savedAt: value.savedAt,
    };
  } catch {
    return null;
  }
}

export function saveState(state: StopwatchState): void {
  try {
    Storage.setItemSync(KEY, JSON.stringify(state));
  } catch {
    // Storage failure must not stop the stopwatch.
  }
}
