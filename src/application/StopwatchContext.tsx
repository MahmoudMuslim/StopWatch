// File: StopwatchContext.tsx — React Context bridge between the engine hook and components.
// Purpose: Provider mounts the engine once; useStopwatch() is the UI-facing accessor.

// Import: Context creation, hook, and node type.
import { createContext, useContext, type ReactNode } from 'react';
// Import: engine hook and its view-model type.
import { useStopwatchEngine, type StopwatchVm } from './useStopwatchEngine.ts';

// Constant: the context itself; null default lets useStopwatch enforce Provider usage.
const StopwatchContext = createContext<StopwatchVm | null>(null);

// Component: mounts the engine once at the root and shares its value with descendants.
export function StopwatchProvider({ children }: { children: ReactNode }) {
  const value = useStopwatchEngine();
  return <StopwatchContext.Provider value={value}>{children}</StopwatchContext.Provider>;
}

// Hook: reads the engine value; throws a clear error when used outside StopwatchProvider.
export function useStopwatch(): StopwatchVm {
  const context = useContext(StopwatchContext);
  if (!context) throw new Error('useStopwatch must be used inside StopwatchProvider');
  return context;
}
