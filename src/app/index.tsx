// File: index.tsx — the single route/screen of the app (Expo Router entry).
// Purpose: full-screen shell with ambient glows; delegates all UI to StopwatchCard.

// Import: native status-bar styling (dark icons on the light background).
import { StatusBar } from 'expo-status-bar';
// Import: plain View for background glow layers and centered content.
import { View } from 'react-native';
// Import: SafeAreaView so content avoids notches/status bars/system gestures.
import { SafeAreaView } from 'react-native-safe-area-context';
// Import: the composed stopwatch card (presentation entry point).
import { StopwatchCard } from '@/presentation/components/StopwatchCard.tsx';
// Import: screen-level styles (background, glows, centering).
import { screenStyles } from '@/presentation/styles/screen.styles.ts';

// Component: home screen — safe area + status bar + glow layers + centered card.
export default function StopwatchScreen() {
  return (
    <SafeAreaView style={screenStyles.screen}>
      <StatusBar style="dark" />
      <View style={screenStyles.glowOne} />
      <View style={screenStyles.glowTwo} />
      <View style={screenStyles.content}>
        <StopwatchCard />
      </View>
    </SafeAreaView>
  );
}
