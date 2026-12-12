import { Stack } from 'expo-router';
import { StopwatchProvider } from '@/application/StopwatchContext.tsx';

export default function RootLayout() {
  return (
    <StopwatchProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </StopwatchProvider>
  );
}
