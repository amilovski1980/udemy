"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { UserPlus, User, Mail, Lock, ArrowRight } from 'lucide-react';
import { useSessionStore } from '@/lib/auth-client';

export default function RegisterPage() {
  const router = useRouter();
  const { user, refresh } = useSessionStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  useEffect(() => {
    if (user) router.replace('/dashboard');
  }, [user, router]);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);

    if (password !== confirm) {
      setError('Les deux mots de passe ne correspondent pas.');
      return;
    }

    setPending(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error ?? 'Inscription impossible.');
        return;
      }
      await refresh();
      router.replace('/dashboard');
    } catch {
      setError('Réseau indisponible, réessayez.');
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="animate-in fade-in duration-500 pt-6">
      <header className="mb-6">
        <h1 className="text-3xl font-black text-[#10173A] tracking-tight mb-1">Créer un compte</h1>
        <p className="text-[#6C7495] text-sm font-medium">Suivez vos cours et reprenez où vous en étiez.</p>
      </header>

      <form onSubmit={submit} className="ios-card p-5 space-y-3">
        <label className="block">
          <span className="text-[11px] font-bold text-[#6C7495] uppercase tracking-wide">Nom complet</span>
          <div className="relative mt-1">
            <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#aeb6d2]" />
            <input
              required
              minLength={2}
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="field pl-9"
              placeholder="Prénom Nom"
            />
          </div>
        </label>

        <label className="block">
          <span className="text-[11px] font-bold text-[#6C7495] uppercase tracking-wide">E-mail</span>
          <div className="relative mt-1">
            <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#aeb6d2]" />
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="field pl-9"
              placeholder="email@exemple.com"
            />
          </div>
        </label>

        <label className="block">
          <span className="text-[11px] font-bold text-[#6C7495] uppercase tracking-wide">Mot de passe</span>
          <div className="relative mt-1">
            <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#aeb6d2]" />
            <input
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="field pl-9"
              placeholder="8 caractères minimum"
            />
          </div>
        </label>

        <label className="block">
          <span className="text-[11px] font-bold text-[#6C7495] uppercase tracking-wide">Confirmer</span>
          <div className="relative mt-1">
            <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#aeb6d2]" />
            <input
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className="field pl-9"
              placeholder="••••••••"
            />
          </div>
        </label>

        {error && (
          <p className="text-[12px] font-semibold text-[#d92d20] bg-[#d92d20]/10 rounded-xl px-3 py-2">{error}</p>
        )}

        <button
          type="submit"
          disabled={pending}
          className="liquid-button rr-cta w-full text-white py-3 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 disabled:opacity-60"
        >
          <UserPlus size={16} /> {pending ? 'Création…' : "S'inscrire"}
        </button>
      </form>

      <div className="ios-card p-4 mt-4 flex items-center justify-between gap-3">
        <p className="text-[12px] text-[#6C7495] font-medium">Déjà inscrit ?</p>
        <Link
          href="/login"
          className="text-[12px] font-bold text-[#2F5BFF] bg-[#2F5BFF]/10 px-3 py-2 rounded-xl inline-flex items-center gap-1 active:scale-95"
        >
          Se connecter <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
