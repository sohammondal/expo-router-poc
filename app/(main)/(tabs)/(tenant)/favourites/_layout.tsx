import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Slot, useRouter, useSegments } from 'expo-router';

function FavouritesToggle() {
  const router = useRouter();
  const segments = useSegments();
  
  // Determine active tab from route segments
  const lastSegment = segments[segments.length - 1];
  const isSearches = lastSegment === 'searches';
  const isListings = lastSegment === 'listings' || !isSearches;

  const handleToggleListings = () => {
    router.push('./listings');
  };

  const handleToggleSearches = () => {
    router.push('./searches');
  };

  return (
    <View style={styles.toggleContainer}>
      <TouchableOpacity
        style={[styles.toggleButton, isListings && styles.toggleButtonActive]}
        onPress={handleToggleListings}>
        <Text
          style={[
            styles.toggleText,
            isListings && styles.toggleTextActive,
          ]}>
          Listings
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.toggleButton, isSearches && styles.toggleButtonActive]}
        onPress={handleToggleSearches}>
        <Text
          style={[
            styles.toggleText,
            isSearches && styles.toggleTextActive,
          ]}>
          Searches
        </Text>
      </TouchableOpacity>
    </View>
  );
}

export default function FavouritesLayout() {
  return (
    <View style={styles.container}>
      <FavouritesToggle />
      <Slot />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
  },
  toggleContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 8,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
  },
  toggleButtonActive: {
    backgroundColor: '#007AFF',
  },
  toggleText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  toggleTextActive: {
    color: 'white',
  },
});

