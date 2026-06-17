import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import {
  User,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { auth, hasFirebaseConfig } from '../firebase';

interface AuthContextType {
  currentUser: User | null;
  loading: boolean;
  authReady: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  logOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const requireAuth = () => {
  if (!auth) {
    throw new Error('Firebase is not configured yet. Add your Firebase values to .env.local and restart npm.cmd start.');
  }

  return auth;
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(hasFirebaseConfig);

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }

    return onAuthStateChanged(auth, user => {
      setCurrentUser(user);
      setLoading(false);
    });
  }, []);

  const signIn = async (email: string, password: string) => {
    await signInWithEmailAndPassword(requireAuth(), email, password);
  };

  const signUp = async (name: string, email: string, password: string) => {
    const credential = await createUserWithEmailAndPassword(requireAuth(), email, password);
    await updateProfile(credential.user, { displayName: name });
    setCurrentUser({ ...credential.user, displayName: name });
  };

  const logOut = async () => {
    await signOut(requireAuth());
  };

  return (
    <AuthContext.Provider value={{
      currentUser,
      loading,
      authReady: hasFirebaseConfig,
      signIn,
      signUp,
      logOut
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
