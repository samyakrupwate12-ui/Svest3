import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';

interface LocalUser {
  email: string;
  fullName: string;
}

interface AuthContextType {
  user: LocalUser | null;
  loading: boolean;
  signUp: (email: string, password: string, fullName: string) => Promise<{ error: Error | null }>;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<LocalUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('svest_user');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    } catch {
      localStorage.removeItem('svest_user');
    }

    setLoading(false);
  }, []);

  const signUp = async (email: string, password: string, fullName: string) => {
    const newUser = { email, fullName };
    localStorage.setItem('svest_user', JSON.stringify(newUser));
    setUser(newUser);
    return { error: null };
  };

  const signIn = async (email: string, password: string) => {
    const newUser = { email, fullName: email.split('@')[0] };
    localStorage.setItem('svest_user', JSON.stringify(newUser));
    setUser(newUser);
    return { error: null };
  };

  const signOut = async () => {
    localStorage.removeItem('svest_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}