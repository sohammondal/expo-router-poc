import { router } from 'expo-router';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function FavouritesListings() {
  const openLDP = () => {
    router.push('/(main)/(screens)/ldp');
  };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Favourite Listings</Text>
      <Text style={styles.content}>
        This screen shows the user's favourite property listings. Currently uses webview.
      </Text>
      <TouchableOpacity style={styles.button} onPress={openLDP}>
        <Text style={styles.buttonText}>Open LDP</Text>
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
    marginBottom: 16,
  },
  content: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginTop: 20,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

