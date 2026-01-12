import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Slot, useRouter, useSegments } from 'expo-router';
import { useEffect, useRef, useState } from 'react';

function FavouritesToggle() {
  const router = useRouter();
  const segments = useSegments();

  const lastSelectedTabRef = useRef<'listings' | 'searches'>('listings');
  const [activeTab, setActiveTab] = useState<'listings' | 'searches'>('listings');

  useEffect(() => {
    const lastSegment = segments[segments.length - 1];
    if (lastSegment === 'searches') {
      setActiveTab('searches');
      lastSelectedTabRef.current = 'searches';
    } else if (lastSegment === 'listings') {
      setActiveTab('listings');
      lastSelectedTabRef.current = 'listings';
    } else {
      setActiveTab(lastSelectedTabRef.current);
    }
  }, [segments]);
  
  const handleToggleListings = () => {
    router.push('./listings');
  };

  const handleToggleSearches = () => {
    router.push('./searches');
  };

  return (
    <View style={styles.toggleContainer}>
      <TouchableOpacity
        style={[styles.toggleButton, activeTab === 'listings' && styles.toggleButtonActive]}
        onPress={handleToggleListings}>
        <Text
          style={[
            styles.toggleText,
            activeTab === 'listings' && styles.toggleTextActive,
          ]}>
          Listings
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.toggleButton, activeTab === 'searches' && styles.toggleButtonActive]}
        onPress={handleToggleSearches}>
        <Text
          style={[
            styles.toggleText,
            activeTab === 'searches' && styles.toggleTextActive,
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

