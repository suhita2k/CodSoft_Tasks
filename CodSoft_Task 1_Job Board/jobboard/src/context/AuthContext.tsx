import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, UserRole } from '../types';
import { mockUsers } from '../data/mockData';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; message: string }>;
  register: (data: RegisterData) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

interface RegisterData {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  companyName?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('workzen_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, _password: string): Promise<{ success: boolean; message: string }> => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const foundUser = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('workzen_user', JSON.stringify(foundUser));
      setIsLoading(false);
      return { success: true, message: 'Login successful!' };
    }
    
    // Demo login: create a demo user based on email pattern
    if (email.includes('employer')) {
      const demoEmployer: User = {
        id: 'demo-employer',
        email,
        name: 'Demo Employer',
        role: 'employer',
        avatar: 'https://ui-avatars.com/api/?name=DE&background=10b981&color=fff',
        company: {
          id: 'demo-company',
          name: 'Demo Company Inc',
          logo: 'https://ui-avatars.com/api/?name=DC&background=14b8a6&color=fff',
          description: 'A demo company for testing purposes.',
          location: 'New York, NY',
          size: '50-200',
          industry: 'Technology'
        },
        createdAt: new Date().toISOString()
      };
      setUser(demoEmployer);
      localStorage.setItem('workzen_user', JSON.stringify(demoEmployer));
      setIsLoading(false);
      return { success: true, message: 'Login successful!' };
    }

    if (email.includes('admin')) {
      const demoAdmin: User = {
        id: 'demo-admin',
        email,
        name: 'Demo Admin',
        role: 'admin',
        avatar: 'https://ui-avatars.com/api/?name=DA&background=ef4444&color=fff',
        createdAt: new Date().toISOString()
      };
      setUser(demoAdmin);
      localStorage.setItem('workzen_user', JSON.stringify(demoAdmin));
      setIsLoading(false);
      return { success: true, message: 'Login successful!' };
    }

    if (email.includes('recruiter')) {
      const demoRecruiter: User = {
        id: 'demo-recruiter',
        email,
        name: 'Demo Recruiter',
        role: 'recruiter',
        avatar: 'https://ui-avatars.com/api/?name=DR&background=f59e0b&color=fff',
        createdAt: new Date().toISOString()
      };
      setUser(demoRecruiter);
      localStorage.setItem('workzen_user', JSON.stringify(demoRecruiter));
      setIsLoading(false);
      return { success: true, message: 'Login successful!' };
    }

    // Default to candidate
    const demoCandidate: User = {
      id: 'demo-candidate',
      email,
      name: 'Demo User',
      role: 'candidate',
      avatar: 'https://ui-avatars.com/api/?name=DU&background=14b8a6&color=fff',
      skills: ['JavaScript', 'React', 'Node.js'],
      experience: '3 years',
      location: 'San Francisco, CA',
      createdAt: new Date().toISOString()
    };
    setUser(demoCandidate);
    localStorage.setItem('workzen_user', JSON.stringify(demoCandidate));
    setIsLoading(false);
    return { success: true, message: 'Login successful!' };
  };

  const register = async (data: RegisterData): Promise<{ success: boolean; message: string }> => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));

    const newUser: User = {
      id: `user-${Date.now()}`,
      email: data.email,
      name: data.name,
      role: data.role,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(data.name)}&background=14b8a6&color=fff`,
      createdAt: new Date().toISOString(),
      ...(data.role === 'employer' && data.companyName ? {
        company: {
          id: `company-${Date.now()}`,
          name: data.companyName,
          logo: `https://ui-avatars.com/api/?name=${encodeURIComponent(data.companyName)}&background=10b981&color=fff`
        }
      } : {})
    };

    setUser(newUser);
    localStorage.setItem('workzen_user', JSON.stringify(newUser));
    setIsLoading(false);
    return { success: true, message: 'Registration successful!' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('workzen_user');
  };

  const updateProfile = (data: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      localStorage.setItem('workzen_user', JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      isLoading,
      login,
      register,
      logout,
      updateProfile
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
