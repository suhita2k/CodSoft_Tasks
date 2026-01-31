import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, AuthContextType } from '@/types';
import {
  findUserByEmail,
  createUser,
  setAuthToken,
  clearAuthToken,
  getUserFromToken,
  simpleHash,
} from '@/utils/storage';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing auth token on mount
    const existingUser = getUserFromToken();
    if (existingUser) {
      setUser(existingUser);
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    const foundUser = findUserByEmail(email);
    
    if (!foundUser) {
      return { success: false, error: 'User not found. Please check your email.' };
    }

    if (foundUser.password !== simpleHash(password)) {
      return { success: false, error: 'Invalid password. Please try again.' };
    }

    setAuthToken(foundUser.id);
    setUser(foundUser);
    return { success: true };
  };

  const register = async (
    username: string,
    email: string,
    password: string
  ): Promise<{ success: boolean; error?: string }> => {
    const existingUser = findUserByEmail(email);
    
    if (existingUser) {
      return { success: false, error: 'An account with this email already exists.' };
    }

    if (username.length < 3) {
      return { success: false, error: 'Username must be at least 3 characters.' };
    }

    if (password.length < 6) {
      return { success: false, error: 'Password must be at least 6 characters.' };
    }

    const newUser = createUser(username, email, password);
    setAuthToken(newUser.id);
    setUser(newUser);
    return { success: true };
  };

  const logout = () => {
    clearAuthToken();
    setUser(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-50">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-600 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
