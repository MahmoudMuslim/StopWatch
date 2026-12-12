// File: _layout.tsx — Expo Router root layout (wraps every route).
// Purpose: mount the stopwatch store once for the whole app.

// Import: stack navigator from Expo Router.
import { Stack } from 'expo-router';
// Import: provider that owns the stopwatch engine/state.
import { StopwatchProvider } from '@/application/StopwatchContext.tsx';

// Component: root layout — Provider outside, header-less Stack inside.
export default function RootLayout() {
  return (
    <StopwatchProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </StopwatchProvider>
  );
}
