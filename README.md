# StopWatch

A mobile stopwatch built with **Expo SDK 58 + React Native + Expo Router**, organized in a clean layered architecture. Every source file opens with a comment describing its purpose, and every type, constant, function, effect, component, and style block is preceded by a short comment explaining what it does.

## Features

- **Start / Pause / Reset** with a large `mm:ss.cs` (centisecond) readout
- **Laps with splits** — each lap shows total elapsed time plus the split since the previous lap
- **Fastest-lap highlight** — the quickest lap is marked `★ Best` in gold (needs 2+ laps)
- **Undo lap** — removes the most recent lap
- **Persistence** — elapsed time, running state, and laps survive app restarts; a timer left running keeps counting while the app is closed
- **Haptic feedback** — distinct tap/buzz per action via `expo-haptics`
- **Keep-awake** — screen stays on while the timer runs via `expo-keep-awake`
- **Status badge + pulse ring** — Ready / Running / Paused pill and an animated ring around the icon
- **Context-aware buttons** — Start/Pause/Lap/Reset/Undo enable and disable based on state, with accessibility labels and states

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | Expo SDK 58, React Native 0.88, React 19 |
| Routing | Expo Router (`src/app/`) |
| State | `useReducer` + React Context (no Redux/Zustand) |
| Storage | `expo-sqlite/kv-store` (synchronous, versioned key `stopwatch.state.v1`) |
| Feedback | `expo-haptics`, `expo-keep-awake` |
| Tests | Node built-in test runner (`node:test`) against the pure domain/reducer code |

## Architecture

```
src/
  app/                     Expo Router routes only (thin screens)
    _layout.tsx            Root layout: mounts StopwatchProvider + header-less Stack
    index.tsx              Home screen shell: safe area, glows, centered card
  domain/                  Pure logic, zero dependencies
    stopwatch.ts           formatTime, elapsedAt, buildLaps, fastestLapIndex
    stopwatch.test.mjs     Node tests for the domain + reducer
  application/             State management
    stopwatchReducer.ts    StopwatchState, StopwatchAction, initialState, reducer
    useStopwatchEngine.ts  Engine hook: tick interval, persistence, keep-awake, haptics
    StopwatchContext.tsx   Provider + useStopwatch() accessor
  infrastructure/          External services
    storage.ts             Validated load/save via expo-sqlite kv-store
  presentation/            UI only — no logic
    components/            StopwatchCard, TimeDisplay, ControlButtons,
                           LapList, StatusBadge, PulseRing
    styles/                One stylesheet per component (screen, card, controls,
                           lapList, status, timeDisplay, pulseRing)
    theme/tokens.ts        Design tokens: colors, radii, spacing
```

Data flow: **UI components → `actions` → reducer → state → UI**. Side effects (interval ticking, saving, haptics, keep-awake) live in `useStopwatchEngine`, never in components. Time math lives in `src/domain/stopwatch.ts` and is fully unit-tested.

### How timing works

- The engine runs a 16 ms interval while running and dispatches `TICK` with `Date.now()`.
- Elapsed time is always derived from wall-clock timestamps (`elapsedAt`), not accumulated tick counts — so the timer stays accurate across pauses, backgrounding, and restarts.
- While running, state is persisted at most once per second; on pause/reset it is written immediately.
- On launch, persisted state is loaded synchronously and, if it was left running, elapsed is advanced by the time the app was closed.

## Getting started

Prerequisites: Node.js LTS and the Expo Go app on a physical phone (or an emulator). Expo Go bundles only its built-in native modules; this app's native deps (`expo-sqlite`, `expo-haptics`, `expo-keep-awake`) are inlined by the SDK 58 Expo Go build used during development — use a development build (`npx expo run:android` / `npx expo run:ios`, or an EAS build) for production/native verification.

```bash
npm install
npx expo start --android   # opens the dev server and the app on a connected device/emulator
```

> Windows note: if port `8081` is taken (e.g. by Docker), start on another port: `npx expo start --android --port 8083`, then map the device with `adb reverse tcp:8083 tcp:8083` and open `exp://127.0.0.1:8083`.

### Scripts

| Command | What it does |
| --- | --- |
| `npm start` | Start the Expo dev server |
| `npm run android` / `ios` / `web` | Start and open on that platform |
| `npm run lint` | Run ESLint (`expo lint`) |
| `npx tsc --noEmit` | Typecheck |
| `node --test src/domain/stopwatch.test.mjs` | Run domain + reducer tests |

## Project layout notes

- **Comments everywhere** — each file starts with a `File:` header (purpose + role in the architecture), and each code block (imports, types, constants, functions, effects, JSX sections, style keys) has a one-line `//` comment above it describing it.
- **Styles are split per component** under `src/presentation/styles/` and read colors/radii/spacing from `src/presentation/theme/tokens.ts` — change the theme in one file.
- **App name** is `StopWatch` (`app.json` → `expo.name`); slug/scheme remain `stopwatch`.
- **Storage is defensive** — corrupted or shape-mismatched saves are discarded and the stopwatch starts fresh instead of crashing.
- **Accessibility** — buttons expose `accessibilityLabel`, `accessibilityRole="button"`, and disabled state; the time readout announces itself as `Elapsed mm:ss.cs`.

## Known limits

- Minutes are not wrapped at 60 (e.g. `61:01.23` after an hour) — intentional for a stopwatch.
- Lap list is a plain mapped view (no virtualization); hundreds of laps would still render fine, but a `FlatList` would be the upgrade path.
- Saved state uses a single versioned key; a future schema change should bump to `stopwatch.state.v2` or migrate.

## Verification (last run)

- `node --test src/domain/stopwatch.test.mjs` — 3/3 tests pass
- `npx tsc --noEmit` — clean
- `npx expo lint` — clean
- `npx expo install --check` — dependencies up to date
- On-device (Android + Expo Go): start/lap/undo/pause/reset flow and persistence across force-stop + relaunch verified via screenshots.
