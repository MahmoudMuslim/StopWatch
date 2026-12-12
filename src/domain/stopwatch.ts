// File: stopwatch.ts — pure stopwatch math with no UI or storage dependencies.
// Purpose: formatting elapsed time and deriving lap totals/splits/fastest lap.

// Type: one recorded lap — `total` is time since start, `split` is time since previous lap.
export type Lap = { total: number; split: number };

// Helper: pads a number to two digits so "5" displays as "05".
const pad = (value: number) => String(value).padStart(2, '0');

// Function: formats milliseconds as `mm:ss.cs` (centiseconds), never negative.
export function formatTime(ms: number): string {
  // Convert to centiseconds (hundredths of a second); clamp negatives to 0.
  const centiseconds = Math.max(0, Math.floor(ms / 10));
  // Total minutes may exceed 59 (e.g. 61:01.23) — minutes are not wrapped.
  const minutes = Math.floor(centiseconds / 6000);
  // Seconds within the current minute (0–59).
  const seconds = Math.floor(centiseconds / 100) % 60;
  // Assemble mm:ss.cs with zero-padded parts.
  return `${pad(minutes)}:${pad(seconds)}.${pad(centiseconds % 100)}`;
}

// Function: elapsed time at `now` given when timing (re)started and prior accumulated ms.
// Using wall-clock deltas keeps the timer accurate across background/restarts.
export function elapsedAt(startedAt: number, now: number, accumulated = 0): number {
  // Never return a negative duration if clocks disagree.
  return accumulated + Math.max(0, now - startedAt);
}

// Function: converts recorded lap totals into laps with per-lap split times.
export function buildLaps(totals: number[]): Lap[] {
  // The virtual "previous lap" before lap 1 is time zero.
  let previous = 0;
  // Map each total to a lap whose split is measured from the previous lap.
  return totals.map((total) => {
    const lap = { total, split: total - previous };
    previous = total;
    return lap;
  });
}

// Function: index of the lap with the smallest split, or -1 when fewer than 2 laps exist.
export function fastestLapIndex(laps: Lap[]): number {
  // A single lap is not highlighted as "fastest" — there is nothing to compare it with.
  if (laps.length < 2) return -1;
  // Reduce over laps keeping the index with the minimum split (earliest wins ties).
  return laps.reduce((best, lap, index) => (lap.split < laps[best].split ? index : best), 0);
}
