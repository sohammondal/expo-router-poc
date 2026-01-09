import React, { createContext, useContext, useState, ReactNode } from 'react';

type User = {
  type: 'TENANT' | 'LANDLORD';
  id: string;
  name: string;
};

interface AuthContextType {
  isAuthenticated: boolean;
  isLandlord: boolean;
  user: User | null;
  logIn: () => Promise<User>;
  logOut: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  const logIn = async (): Promise<User> => {
    // Mock login - creates a landlord user for demo
    const mockUser: User = {
      type: 'LANDLORD',
      id: '1',
      name: 'Demo Landlord',
    };
    setUser(mockUser);
    setIsAuthenticated(true);
    return mockUser;
  };

  const logOut = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  const isLandlord = user?.type === 'LANDLORD';

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        isLandlord,
        user,
        logIn,
        logOut,
      }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
}

