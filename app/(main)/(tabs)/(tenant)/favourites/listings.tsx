import { View, Text, StyleSheet } from 'react-native';

export default function FavouritesListings() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Favourite Listings</Text>
      <Text style={styles.content}>
        This screen shows the user's favourite property listings. Currently uses webview.
      </Text>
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
});

