import { Stack } from 'expo-router';

export default function ChatLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'fade',
      }}>
      <Stack.Screen name="index" />
      <Stack.Screen 
        name="details"
        options={{
          presentation: 'card', // 'card' supports gestures, 'fullScreenModal' does not
          animation: 'slide_from_right', // Standard slide works better with gestures
          gestureEnabled: true, // Enable swipe back gesture
          gestureDirection: 'horizontal', // Horizontal swipe from left edge
        }} 
      />
    </Stack>
  );
}

