// File: storage.ts — synchronous persistence for stopwatch state (expo-sqlite kv-store).
// Purpose: survive app restarts; any failure degrades to a fresh timer, never a crash.

// Import: synchronous key/value store backed by SQLite (no async API needed at startup).
import Storage from 'expo-sqlite/kv-store';
// Import: the state shape being persisted/validated.
import type { StopwatchState } from '../application/stopwatchReducer.ts';

// Constant: storage key — versioned (`v1`) so a future schema change can migrate safely.
const KEY = 'stopwatch.state.v1';

// Function: loads and validates saved state, returning fresh-state (null) on any problem.
export function loadState(): StopwatchState | null {
  try {
    // Read raw JSON string synchronously; null when nothing was ever saved.
    const raw = Storage.getItemSync(KEY);
    if (!raw) return null;
    // Parse defensively: stored bytes are untrusted (may be stale/corrupt).
    const value = JSON.parse(raw) as Partial<StopwatchState>;
    // Validate required fields before trusting them; discard invalid saves.
    if (
      typeof value.elapsed !== 'number' ||
      !Number.isFinite(value.elapsed) ||
      typeof value.running !== 'boolean' ||
      typeof value.savedAt !== 'number' ||
      !Array.isArray(value.laps)
    ) {
      return null;
    }
    // Normalize: clamp elapsed >= 0, keep only finite lap numbers, default startedAt to 0.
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
    // Any read/parse error → treat as "no saved state".
    return null;
  }
}

// Function: persists the current state as JSON under KEY; failures are swallowed.
export function saveState(state: StopwatchState): void {
  try {
    Storage.setItemSync(KEY, JSON.stringify(state));
  } catch {
    // Storage failure must not stop the stopwatch.
  }
}
