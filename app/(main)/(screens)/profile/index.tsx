import { View, StyleSheet } from 'react-native';
import { useUserViewContext, UserView } from '@/contexts/UserViewContext';
import { useAuthContext } from '@/contexts/AuthContext';
import { TenantProfile } from '@/screens/Profile/TenantProfile';
import { LandLordProfile } from '@/screens/Profile/LandLordProfile';
import { UnauthenticatedProfile } from '@/screens/Profile/UnauthenticatedProfie';

export default function ProfileIndex() {
  const { isAuthenticated } = useAuthContext();
  const { userView } = useUserViewContext();

  if (!isAuthenticated) {
    return <UnauthenticatedProfile />;
  }

  return (
    <View style={styles.container}>
      {userView === UserView.Landlord ? <LandLordProfile /> : <TenantProfile />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    gap: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  content: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

