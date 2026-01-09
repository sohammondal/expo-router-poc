import React, { createContext, useContext, useState, ReactNode } from 'react';

export enum UserView {
  Tenant = 'Tenant',
  Landlord = 'Landlord',
}

interface UserViewContextType {
  userView: UserView;
  switchUserView: (view: UserView, options?: { showLoader?: boolean }) => void;
}

const UserViewContext = createContext<UserViewContextType | undefined>(undefined);

export function UserViewProvider({ children }: { children: ReactNode }) {
  const [userView, setUserView] = useState<UserView>(UserView.Tenant);

  const switchUserView = (view: UserView, options?: { showLoader?: boolean }) => {
    if (options?.showLoader) {
      // In real app, you'd show a loader here
      console.log('Switching view with loader...');
    }
    setUserView(view);
  };

  return (
    <UserViewContext.Provider value={{ userView, switchUserView }}>
      {children}
    </UserViewContext.Provider>
  );
}

export function useUserViewContext() {
  const context = useContext(UserViewContext);
  if (context === undefined) {
    throw new Error('useUserViewContext must be used within a UserViewProvider');
  }
  return context;
}

