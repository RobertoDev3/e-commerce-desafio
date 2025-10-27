'use client';
import { Session } from '@/types/auth';
import { create } from 'zustand';

type AuthState = {
  user: Session | null;
  loading: boolean;
  loadSession: () => Promise<void>;

  register: (input: {
    name: string;
    email: string;
    password: string;
  }) => Promise<{ ok: boolean; error?: string }>;

  login: (
    email: string,
    password: string,
  ) => Promise<{ ok: boolean; error?: string }>;

  logout: () => Promise<void>;
};

export const useAuth = create<AuthState>(set => ({
  user: null,
  loading: true,

  loadSession: async () => {
    try {
      const res = await fetch('/api/auth/me', { cache: 'no-store' });
      if (!res.ok) throw new Error('failed');
      const data = (await res.json()) as { session: Session };
      set({ user: data.session ?? null, loading: false });
    } catch {
      set({ user: null, loading: false });
    }
  },

  register: async input => {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      });
      const data = await res.json();
      if (!res.ok || !data.ok)
        return { ok: false, error: data.error ?? 'Erro ao cadastrar' };

      await useAuth.getState().loadSession();
      return { ok: true };
    } catch {
      return { ok: false, error: 'Erro inesperado' };
    }
  },

  login: async (email, password) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok)
        return { ok: false, error: data.error ?? 'Falha no login' };

      await useAuth.getState().loadSession();
      return { ok: true };
    } catch {
      return { ok: false, error: 'Erro inesperado' };
    }
  },

  logout: async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } finally {
      set({ user: null });
    }
  },
}));
