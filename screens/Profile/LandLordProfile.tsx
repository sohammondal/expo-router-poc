import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useUserViewContext, UserView } from '@/contexts/UserViewContext';
import { useAuthContext } from '@/contexts/AuthContext';

export function LandLordProfile() {
  const router = useRouter();
  const { switchUserView } = useUserViewContext();
  const { logOut } = useAuthContext();

  const handleSwitchToTenant = () => {
    switchUserView(UserView.Tenant, { showLoader: true });
    router.replace('/(main)/(tabs)/(tenant)/home');
  };

  const handleLogout = () => {
    logOut();
    router.replace('/(main)/(tabs)/(tenant)/home');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Landlord Profile</Text>
      <Text style={styles.content}>
        This is the landlord profile screen. Content varies based on user view.
      </Text>
      <TouchableOpacity style={styles.button} onPress={handleSwitchToTenant}>
        <Text style={styles.buttonText}>Switch to Tenant View</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={handleLogout}>
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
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
    marginBottom: 24,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 16,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});

