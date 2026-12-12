export type Lap = { total: number; split: number };

const pad = (value: number) => String(value).padStart(2, '0');

export function formatTime(ms: number): string {
  const centiseconds = Math.max(0, Math.floor(ms / 10));
  const minutes = Math.floor(centiseconds / 6000);
  const seconds = Math.floor(centiseconds / 100) % 60;
  return `${pad(minutes)}:${pad(seconds)}.${pad(centiseconds % 100)}`;
}

export function elapsedAt(startedAt: number, now: number, accumulated = 0): number {
  return accumulated + Math.max(0, now - startedAt);
}

export function buildLaps(totals: number[]): Lap[] {
  let previous = 0;
  return totals.map((total) => {
    const lap = { total, split: total - previous };
    previous = total;
    return lap;
  });
}

export function fastestLapIndex(laps: Lap[]): number {
  if (laps.length < 2) return -1;
  return laps.reduce((best, lap, index) => (lap.split < laps[best].split ? index : best), 0);
}
