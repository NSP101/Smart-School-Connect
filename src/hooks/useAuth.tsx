import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { UserRole } from '../types';

interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

interface AuthContextType {
  user: AuthUser | null;
  login: (email: string, password: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

const demoUsers: Record<UserRole, AuthUser> = {
  student: { id: 'STU001', name: 'Arjun Kumar', email: 'arjun.kumar@student.gvis.edu', role: 'student' },
  parent: { id: 'PAR001', name: 'Rajesh Kumar', email: 'rajesh.kumar@email.com', role: 'parent' },
  teacher: { id: 'TCH001', name: 'Priya Sharma', email: 'priya.sharma@gvis.edu', role: 'teacher' },
  admin: { id: 'ADM001', name: 'School Administrator', email: 'admin@gvis.edu', role: 'admin' },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const stored = localStorage.getItem('ssc_user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('ssc_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('ssc_user');
    }
  }, [user]);

  const login = async (email: string, _password: string, role: UserRole): Promise<boolean> => {
    // Demo login: accept any password for demo accounts
    const demoUser = demoUsers[role];
    if (demoUser) {
      setUser(demoUser);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ssc_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
