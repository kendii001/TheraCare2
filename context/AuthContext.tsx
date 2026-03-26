import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { getItem, setItem, removeItem } from '@/hooks/useStorage';

export interface User {
  id: string;
  nickname: string;
  email: string;
  password: string;
  role: 'user' | 'therapist';
  ageBracket?: string;
  avatar?: string | null;
  // therapist-only fields
  fullName?: string;
  specialization?: string;
  yearsExp?: string;
  sessionRate?: string;
  bio?: string;
  certificate?: string | null;
  verified?: boolean;
  bookings?: Booking[];
  clients?: string[];
}

export interface Booking {
  id: string;
  clientName: string;
  clientAge: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  note: string;
  paid: boolean;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  registerUser: (data: Partial<User>) => Promise<{ success: boolean; error?: string }>;
  registerTherapist: (data: Partial<User>) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

const USERS_KEY = 'tc_users_v2';
const SESSION_KEY = 'tc_session_v2';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // Restore session on mount
  useEffect(() => {
    getItem<User>(SESSION_KEY).then(saved => { if (saved) setUser(saved); });
  }, []);

  const getAllUsers = () => getItem<User[]>(USERS_KEY).then(u => u || []);

  const login = async (email: string, password: string) => {
    const users = await getAllUsers();
    const found = users.find(u => u.email === email && u.password === password);
    if (!found) return { success: false, error: 'Invalid email or password' };
    setUser(found);
    await setItem(SESSION_KEY, found);
    return { success: true };
  };

  const registerUser = async (data: Partial<User>) => {
    const users = await getAllUsers();
    if (users.find(u => u.email === data.email)) return { success: false, error: 'Email already registered' };
    const newUser: User = { ...data as User, id: Date.now().toString(), role: 'user' };
    await setItem(USERS_KEY, [...users, newUser]);
    setUser(newUser);
    await setItem(SESSION_KEY, newUser);
    return { success: true };
  };

  const registerTherapist = async (data: Partial<User>) => {
    const users = await getAllUsers();
    if (users.find(u => u.email === data.email)) return { success: false, error: 'Email already registered' };
    const newUser: User = {
      ...data as User,
      id: Date.now().toString(),
      role: 'therapist',
      nickname: data.fullName || '',
      verified: false,
      bookings: [],
      clients: [],
    };
    await setItem(USERS_KEY, [...users, newUser]);
    setUser(newUser);
    await setItem(SESSION_KEY, newUser);
    return { success: true };
  };

  const logout = async () => {
    setUser(null);
    await removeItem(SESSION_KEY);
  };

  const updateUser = async (updates: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...updates };
    setUser(updated);
    await setItem(SESSION_KEY, updated);
    const users = await getAllUsers();
    await setItem(USERS_KEY, users.map(u => u.id === updated.id ? updated : u));
  };

  return (
    <AuthContext.Provider value={{ user, login, registerUser, registerTherapist, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
