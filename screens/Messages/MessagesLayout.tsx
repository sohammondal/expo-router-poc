import { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Pressable,
  Platform,
  Modal,
  Dimensions,
} from 'react-native';
import { Slot, useRouter, useSegments } from 'expo-router';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type MessagesStatus = 'active' | 'pending' | 'rented';

function MessagesToggle() {
  const router = useRouter();
  const segments = useSegments();
  const lastSelectedStatusRef = useRef<MessagesStatus>('active');
  const [status, setStatus] = useState<MessagesStatus>(lastSelectedStatusRef.current);
  
  // Sync status from segments when available, but keep last known status when navigating away
  useEffect(() => {
    // Check if we're in a messages status screen (active, pending, rented)
    const messagesStatusIndex = segments.findIndex(seg =>
      ['active', 'pending', 'rented'].includes(seg)
    );
    
    if (messagesStatusIndex !== -1) {
      const currentStatus = segments[messagesStatusIndex] as MessagesStatus;
      if (['active', 'pending', 'rented'].includes(currentStatus)) {
        setStatus(currentStatus);
        lastSelectedStatusRef.current = currentStatus;
      }
    } else {
      // When not in messages status route, use the last known status
      // This ensures the highlight persists when navigating away
      setStatus(lastSelectedStatusRef.current);
    }
  }, [segments]);
  
  const handleToggle = (newStatus: MessagesStatus) => {
    router.push(`./${newStatus}`);
    setStatus(newStatus);
    lastSelectedStatusRef.current = newStatus;
  };

  return (
    <View style={styles.toggleContainer}>
      <TouchableOpacity
        style={[styles.toggleButton, status === 'active' && styles.toggleButtonActive]}
        onPress={() => handleToggle('active')}>
        <Text style={[styles.toggleText, status === 'active' && styles.toggleTextActive]}>
          Active
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.toggleButton, status === 'pending' && styles.toggleButtonActive]}
        onPress={() => handleToggle('pending')}>
        <Text style={[styles.toggleText, status === 'pending' && styles.toggleTextActive]}>
          Pending
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.toggleButton, status === 'rented' && styles.toggleButtonActive]}
        onPress={() => handleToggle('rented')}>
        <Text style={[styles.toggleText, status === 'rented' && styles.toggleTextActive]}>
          Rented
        </Text>
      </TouchableOpacity>
    </View>
  );
}

function BurgerMenu() {
  const router = useRouter();
  const [menuVisible, setMenuVisible] = useState(false);  
  const insets = useSafeAreaInsets();


  const handleMenuOption = (status: 'shortlisted' | 'archived' | 'expired' | 'unread') => {
    setMenuVisible(false);
    router.push(`/(main)/(screens)/messages/${status}`);
  };

  const menuOptions = [
    { key: 'shortlisted', label: 'Shortlisted' },
    { key: 'archived', label: 'Archived' },
    { key: 'expired', label: 'Expired' },
    { key: 'unread', label: 'Unread' },
  ] as const;

  return (
    <>
      <Pressable onPress={() => setMenuVisible(true)} style={styles.burgerButton}>
        <MaterialIcons name="more-vert" size={24} color="#11181C" />
      </Pressable>

      <Modal
        visible={menuVisible}
        transparent={true}
        animationType="slide"
        statusBarTranslucent={Platform.OS === 'android'}
        onRequestClose={() => setMenuVisible(false)}>
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setMenuVisible(false)}>
          <Pressable
            style={[
              styles.modalContent,
              {
                paddingBottom: insets.bottom + 20,
                maxHeight: Dimensions.get('window').height * 0.6,
              },
            ]}
            onPress={e => e.stopPropagation()}>
            {/* Modal Handle */}
            <View style={styles.modalHandle} />

            {/* Modal Header */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>More Options</Text>
              <Pressable
                onPress={() => setMenuVisible(false)}
                style={styles.modalCloseButton}>
                <MaterialIcons name="close" size={24} color="#11181C" />
              </Pressable>
            </View>

            {/* Menu Options */}
            <View style={styles.menuOptionsContainer}>
              {menuOptions.map(option => (
                <Pressable
                  key={option.key}
                  style={styles.menuOption}
                  onPress={() => handleMenuOption(option.key)}>
                  <Text style={styles.menuOptionText}>{option.label}</Text>
                  <MaterialIcons name="chevron-right" size={20} color="#666" />
                </Pressable>
              ))}
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

export function MessagesLayout() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <MessagesToggle />
        <BurgerMenu />
      </View>
      <Slot />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 12,
  },
  toggleContainer: {
    flexDirection: 'row',
    flex: 1,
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
    backgroundColor: '#0a7ea4',
  },
  toggleText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  toggleTextActive: {
    color: 'white',
  },
  burgerButton: {
    padding: 4,
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
    ...(Platform.OS === 'android' && {
      paddingTop: 0,
    }),
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 12,
    paddingHorizontal: 20,
    minHeight: 200,
  },
  modalHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#d0d0d0',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 16,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#11181C',
  },
  modalCloseButton: {
    padding: 4,
  },
  menuOptionsContainer: {
    gap: 0,
  },
  menuOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  menuOptionText: {
    fontSize: 16,
    color: '#11181C',
  },
});
