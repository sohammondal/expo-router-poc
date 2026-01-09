import { View, Text, StyleSheet } from 'react-native';

export default function FavouritesSearches() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Saved Searches</Text>
      <Text style={styles.content}>
        This screen shows the user's saved search queries. Currently uses webview.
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

