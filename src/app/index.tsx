import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StopwatchCard } from '@/presentation/components/StopwatchCard.tsx';
import { screenStyles } from '@/presentation/styles/screen.styles.ts';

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
