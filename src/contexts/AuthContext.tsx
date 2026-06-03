import { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  username: string;
  name: string;
  role: string;
  initials: string;
  recinto: string;
}

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
}

const MOCK_USERS: Record<string, { password: string; user: User }> = {
  admin: {
    password: 'admin123',
    user: { username: 'admin', name: 'Admin. Central', role: 'Administrador', initials: 'AC', recinto: 'El Abra' },
  },
  gestor: {
    password: 'gestor123',
    user: { username: 'gestor', name: 'Gestor Penitenciario', role: 'Gestor', initials: 'GP', recinto: 'San Sebastián' },
  },
};

const SESSION_KEY = 'sigep_user';

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const saved = sessionStorage.getItem(SESSION_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const login = (username: string, password: string): boolean => {
    const entry = MOCK_USERS[username.toLowerCase()];
    if (!entry || entry.password !== password) return false;
    setUser(entry.user);
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(entry.user));
    return true;
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem(SESSION_KEY);
  };

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
