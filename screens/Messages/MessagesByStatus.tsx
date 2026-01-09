import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter, useSegments } from 'expo-router';
import { useUserViewContext } from '@/contexts/UserViewContext';

export function MessagesByStatus() {
  const router = useRouter();
  const { userView } = useUserViewContext();
  const segments = useSegments();

  const handleOpenChat = () => {
    router.push('/(main)/(screens)/chat/123');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Messages Inbox</Text>
      <Text style={styles.subtitle}>Current view: {userView}</Text>
      <Text style={styles.subtitle}>Inbox Status: {segments[segments.length - 1]}</Text>
      <Text style={styles.content}>
        This is the messages inbox screen. Content varies based on user view (tenant vs landlord).
      </Text>
      <TouchableOpacity style={styles.button} onPress={handleOpenChat}>
        <Text style={styles.buttonText}>Open Chat</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 16,
  },
  content: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
    marginBottom: 24,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

