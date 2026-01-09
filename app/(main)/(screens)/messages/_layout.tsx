import { Stack } from 'expo-router';

export default function MessagesLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        presentation: 'card',
      }}>
      <Stack.Screen
        name="shortlisted"
        options={{
          headerShown: true,
          title: 'Shortlisted Messages',
          headerBackTitle: 'Back',
        }}
      />
      <Stack.Screen
        name="archived"
        options={{
          headerShown: true,
          title: 'Archived Messages',
          headerBackTitle: 'Back',
        }}
      />
      <Stack.Screen
        name="expired"
        options={{
          headerShown: true,
          title: 'Expired Messages',
          headerBackTitle: 'Back',
        }}
      />
      <Stack.Screen
        name="unread"
        options={{
          headerShown: true,
          title: 'Unread Messages',
          headerBackTitle: 'Back',
        }}
      />
    </Stack>
  );
}

