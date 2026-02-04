import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/router';

type User = { email: string; name?: string };

interface AuthContextValue {
  user: User | null;
  signin: (token: string, user: User) => void;
  signout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{children?: React.ReactNode}> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    const userJson = typeof window !== 'undefined' ? localStorage.getItem('user') : null;
    if (token && userJson) {
      try {
        const parsed = JSON.parse(userJson);
        setUser(parsed);
      } catch (e) {
        setUser(null);
      }
    }
  }, []);

  function signin(token: string, user: User) {
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
    }
    setUser(user);
  }

  function signout() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
    setUser(null);
    router.push('/auth/signin');
  }

  return <AuthContext.Provider value={{ user, signin, signout }}>{children}</AuthContext.Provider>;
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
