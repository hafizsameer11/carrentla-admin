import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

import { api, getToken, setToken } from './api';
import { AdminUser } from './types';

type AuthContextValue = {
  admin: AdminUser | null;
  authenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [authenticated, setAuthenticated] = useState<boolean>(Boolean(getToken()));

  useEffect(() => {
    const stored = localStorage.getItem('rc_admin_user');
    if (stored) {
      try {
        setAdmin(JSON.parse(stored));
      } catch {
        /* ignore */
      }
    }
  }, []);

  const login = async (email: string, password: string) => {
    const res = await api.post<{ token: string; admin: AdminUser }>('/auth/admin/login', { email, password });
    setToken(res.token);
    setAdmin(res.admin);
    localStorage.setItem('rc_admin_user', JSON.stringify(res.admin));
    setAuthenticated(true);
  };

  const logout = () => {
    setToken(null);
    localStorage.removeItem('rc_admin_user');
    setAdmin(null);
    setAuthenticated(false);
  };

  return <AuthContext.Provider value={{ admin, authenticated, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
