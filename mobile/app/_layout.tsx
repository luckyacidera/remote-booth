import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { colors } from '@/theme';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          animation: 'slide_from_right',
          contentStyle: { backgroundColor: colors.background },
          headerShown: false,
        }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="create" />
        <Stack.Screen name="join" />
        <Stack.Screen name="gallery" />
        <Stack.Screen name="collage" />
        <Stack.Screen
          name="photo-review"
          options={{ animation: 'fade', contentStyle: { backgroundColor: colors.cameraBackground }, statusBarStyle: 'light' }}
        />
        <Stack.Screen
          name="waiting-for-photos"
          options={{ animation: 'fade', contentStyle: { backgroundColor: colors.cameraBackground }, statusBarStyle: 'light' }}
        />
        <Stack.Screen name="booth/[code]" options={{ headerShown: false }} />
      </Stack>
    </SafeAreaProvider>
  );
}
