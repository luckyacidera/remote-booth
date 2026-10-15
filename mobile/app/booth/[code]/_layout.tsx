import { Stack } from 'expo-router';

import { colors } from '@/theme';

export default function BoothLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="lobby"
        options={{ contentStyle: { backgroundColor: colors.background }, statusBarStyle: 'dark' }}
      />
      <Stack.Screen
        name="camera"
        options={{
          animation: 'fade',
          contentStyle: { backgroundColor: colors.cameraBackground },
          statusBarStyle: 'light',
        }}
      />
      <Stack.Screen
        name="countdown"
        options={{
          animation: 'fade',
          contentStyle: { backgroundColor: colors.cameraBackground },
          statusBarStyle: 'light',
        }}
      />
    </Stack>
  );
}

