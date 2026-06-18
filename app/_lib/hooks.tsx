'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { authApi } from './api';
import type { User, Subscription } from './types';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  subscription: Subscription | null;
  refresh: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<User | null>(null);
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = async () => {
    try {
      const [userData, subData] = await Promise.all([authApi.me(), authApi.subscription()]);
      setUser(userData);
      setSubscription(subData);
    } catch {
      setUser(null);
      setSubscription(null);
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    await authApi.logout();
    setUser(null);
    setSubscription(null);
    router.push('/login');
  };

  useEffect(() => {
    refresh();
  }, []);

  useEffect(() => {
    if (!loading && !user && pathname?.startsWith('/dashboard')) {
      router.push('/login');
    }
  }, [loading, user, pathname, router]);

  return (
    <AuthContext.Provider value={{ user, loading, subscription, refresh, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}

export function useSubscription() {
  const { subscription, user } = useAuth();
  const tier = user?.tier || 'free';
  const limits = {
    free: { wip: 2, pdfExport: false, shareable: false, sizingNotes: false },
    maker: { wip: 10, pdfExport: true, shareable: false, sizingNotes: false },
    pro: { wip: Infinity, pdfExport: true, shareable: true, sizingNotes: true },
  };
  return {
    tier,
    ...limits[tier as keyof typeof limits],
    ...subscription,
  };
}