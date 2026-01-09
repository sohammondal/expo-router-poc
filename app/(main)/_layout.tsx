import { Stack } from 'expo-router';

export default function MainLayout() {
  // Route groups are auto-discovered, we only need to declare the tab shells
  // The actual routing to (tenant) vs (landlord) is handled by index.tsx
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)/(tenant)" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)/(landlord)" options={{ headerShown: false }} />
    </Stack>
  );
}

