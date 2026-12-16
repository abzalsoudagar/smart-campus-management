import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { mockAuth } from '../services/mockService';
import type { User, UserRole } from '../types';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: { email: string; full_name: string; password: string; role: UserRole }) => Promise<void>;
  logout: () => void;
  hasRole: (roles: UserRole[]) => boolean;
  hasAnyRole: (roles: UserRole[]) => boolean;
  refreshUser: () => Promise<void>;
  switchRole: (role: UserRole) => void; // dev helper for role switching
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const storedToken = localStorage.getItem('access_token');
    const storedUser = localStorage.getItem('user');
    if (storedToken && storedUser && mounted) {
      try {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem('access_token');
        localStorage.removeItem('user');
      }
    }
    setIsLoading(false);
    return () => { mounted = false; };
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const data = await mockAuth.login(email, password);
      localStorage.setItem('access_token', data.access_token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setToken(data.access_token);
      setUser(data.user);
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (data: { email: string; full_name: string; password: string; role: UserRole }) => {
    setIsLoading(true);
    try {
      const userData = await mockAuth.register(data);
      await login(data.email, data.password);
      setUser((prev) => (prev ? { ...prev, ...userData } : userData));
    } finally {
      setIsLoading(false);
    }
  };

  const logout = useCallback(() => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
    window.location.href = '/login';
  }, []);

  const hasRole = useCallback((roles: UserRole[]) => {
    if (!user) return false;
    return roles.includes(user.role);
  }, [user]);

  const hasAnyRole = hasRole;

  const refreshUser = async () => {
    if (token) {
      try {
        const userData = await mockAuth.getMe();
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
      } catch {
        logout();
      }
    }
  };

  // Development helper: simulate role switching for testing
  const switchRole = useCallback((role: UserRole) => {
    if (!user) return;
    const switched: User = { ...user, role };
    localStorage.setItem('user', JSON.stringify(switched));
    setUser(switched);
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, token, isLoading, login, register, logout, hasRole, hasAnyRole, refreshUser, switchRole }}>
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
