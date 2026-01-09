import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuthContext } from '@/contexts/AuthContext';
import { useUserViewContext, UserView } from '@/contexts/UserViewContext';

export function TenantProfile() {
  const router = useRouter();
  const { logOut } = useAuthContext();
  const { switchUserView } = useUserViewContext();

  const handleSwitchToLandlord = () => {
    switchUserView(UserView.Landlord, { showLoader: true });
    router.replace('/(main)/(tabs)/(landlord)/dashboard');
  };

  const handleLogout = () => {
    logOut();
    router.replace('/(main)/(tabs)/(tenant)/home');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tenant Profile</Text>
      <Text style={styles.content}>
        This is the tenant profile screen. Content varies based on user view.
      </Text>
        
      <TouchableOpacity style={styles.button} onPress={handleSwitchToLandlord}>
        <Text style={styles.buttonText}>Switch to Landlord View</Text>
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

