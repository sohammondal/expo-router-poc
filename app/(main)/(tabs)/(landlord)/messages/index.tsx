import { Redirect } from 'expo-router';

export default function MessagesIndex() {
  return <Redirect href="/(main)/(tabs)/(landlord)/messages/active" />;
}
