import { useRouter } from 'expo-router';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function ShortlistedMessages() {
  const router = useRouter();

  const handleOpenChat = () => {
    router.push('/(main)/(screens)/chat/123');
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.subtitle}>Shortlisted Messages</Text>
        <Text style={styles.description}>
          This screen shows shortlisted messages. Messages that have been shortlisted for later reference.
        </Text>
        <TouchableOpacity style={styles.button} onPress={handleOpenChat}>
          <Text style={styles.buttonText}>Open Chat</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  subtitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#11181C',
  },
  description: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginBlock: 12
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
