"use client";
import { create } from 'zustand';

// Session côté client : miroir de /api/auth/me. Le rôle n'est jamais utilisé
// pour autoriser quoi que ce soit — les routes serveur revérifient la session.

export type Role = 'STUDENT' | 'INSTRUCTOR' | 'ADMIN';

export interface SessionUser {
  id: string;
  email: string;
  name: string;
  role: Role;
  createdAt: string;
}

interface SessionState {
  user: SessionUser | null;
  loading: boolean;
  refresh: () => Promise<void>;
  logout: () => Promise<void>;
}

export const useSessionStore = create<SessionState>((set) => ({
  user: null,
  loading: true,

  refresh: async () => {
    try {
      const res = await fetch('/api/auth/me', { cache: 'no-store' });
      const data = (await res.json()) as { user: SessionUser | null };
      set({ user: data.user ?? null, loading: false });
    } catch {
      set({ user: null, loading: false });
    }
  },

  logout: async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    set({ user: null, loading: false });
  },
}));
