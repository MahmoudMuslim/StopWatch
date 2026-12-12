import { createContext, useContext, type ReactNode } from 'react';
import { useStopwatchEngine, type StopwatchVm } from './useStopwatchEngine.ts';

const StopwatchContext = createContext<StopwatchVm | null>(null);

export function StopwatchProvider({ children }: { children: ReactNode }) {
  const value = useStopwatchEngine();
  return <StopwatchContext.Provider value={value}>{children}</StopwatchContext.Provider>;
}

export function useStopwatch(): StopwatchVm {
  const context = useContext(StopwatchContext);
  if (!context) throw new Error('useStopwatch must be used inside StopwatchProvider');
  return context;
}
