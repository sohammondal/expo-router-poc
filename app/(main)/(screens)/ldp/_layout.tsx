import { Stack } from 'expo-router';

export default function LDPLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'fade',
      }}>
      <Stack.Screen name="index" />
    </Stack>
  );
}

