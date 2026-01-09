import { Redirect } from 'expo-router';
import { useAuthContext } from '@/contexts/AuthContext';
import { useUserViewContext, UserView } from '@/contexts/UserViewContext';

export default function MainIndex() {
  const { isAuthenticated } = useAuthContext();
  const { userView } = useUserViewContext();

  // Unauthenticated defaults to tenant tab shell
  // Authenticated shows appropriate tab shell based on userView
  const shouldShowLandlord = isAuthenticated && userView === UserView.Landlord;

  if (shouldShowLandlord) {
    return <Redirect href="/(main)/(tabs)/(landlord)/dashboard" />;
  }

  return <Redirect href="/(main)/(tabs)/(tenant)/home" />;
}

