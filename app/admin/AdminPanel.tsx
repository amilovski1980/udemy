"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { LayoutDashboard, BookOpen, Users, LogOut, ShieldCheck, Plug, CheckCircle, AlertCircle, Euro } from 'lucide-react';
import { courses } from '@/data/courses';
import { useSessionStore, type Role } from '@/lib/auth-client';

interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: Role;
  createdAt: string;
  courseCount: number;
  totalSpent: number;
}

interface Totals {
  accounts: number;
  enrollments: number;
  revenue: number;
}

interface Integration {
  key: string;
  label: string;
  ready: boolean;
  detail: string;
}

const ROLE_LABEL: Record<Role, string> = {
  STUDENT: 'Étudiant',
  INSTRUCTOR: 'Formateur',
  ADMIN: 'Admin',
};

export default function AdminPanel({ adminName, adminEmail }: { adminName: string; adminEmail: string }) {
  const router = useRouter();
  const { logout } = useSessionStore();
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [integrations, setIntegrations] = useState<Integration[]>([]);
  const [totals, setTotals] = useState<Totals>({ accounts: 0, enrollments: 0, revenue: 0 });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/api/admin/users', { cache: 'no-store' });
        const data = (await res.json()) as { users?: AdminUser[]; totals?: Totals; error?: string };
        if (cancelled) return;
        if (!res.ok) {
          setError(data.error ?? 'Chargement impossible.');
          return;
        }
        setUsers(data.users ?? []);
        if (data.totals) setTotals(data.totals);
      } catch {
        if (!cancelled) setError('Réseau indisponible.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/api/config', { cache: 'no-store' });
        const data = (await res.json()) as { integrations?: Integration[] };
        if (!cancelled) setIntegrations(data.integrations ?? []);
      } catch {
        if (!cancelled) setIntegrations([]);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const changeRole = async (userId: string, role: Role) => {
    setError(null);
    const res = await fetch('/api/admin/users', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, role }),
    });
    const data = (await res.json()) as { user?: AdminUser; error?: string };
    if (!res.ok || !data.user) {
      setError(data.error ?? 'Modification impossible.');
      return;
    }
    setUsers((prev) => prev.map((u) => (u.id === data.user!.id ? data.user! : u)));
  };

  const onLogout = async () => {
    await logout();
    router.replace('/login');
  };

  return (
    <div className="animate-in fade-in duration-500 pt-2">
      <header className="mb-5 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-3xl font-black text-[#10173A] tracking-tight mb-1">Administration</h1>
          <p className="text-[#6C7495] text-sm font-medium truncate">{adminName} · {adminEmail}</p>
        </div>
        <button
          onClick={onLogout}
          className="shrink-0 text-[11px] font-bold text-[#d92d20] bg-[#d92d20]/10 px-3 py-2 rounded-xl inline-flex items-center gap-1 active:scale-95"
        >
          <LogOut size={14} /> Quitter
        </button>
      </header>

      <div className="grid grid-cols-3 gap-2 mb-5">
        <Stat icon={<Users size={14} />} label="Comptes" value={String(totals.accounts || users.length)} />
        <Stat icon={<BookOpen size={14} />} label="Cours vendus" value={String(totals.enrollments)} />
        <Stat icon={<Euro size={14} />} label="Chiffre" value={`${totals.revenue.toFixed(2)} €`} />
      </div>

      {error && (
        <p className="text-[12px] font-semibold text-[#d92d20] bg-[#d92d20]/10 rounded-xl px-3 py-2 mb-4">{error}</p>
      )}

      <section className="mb-5">
        <div className="flex items-center gap-2 mb-2 px-1">
          <Plug size={14} className="text-[#7A4DFF]" />
          <h2 className="text-[13px] font-black text-[#10173A]">Intégrations</h2>
        </div>

        <div className="ios-card divide-y divide-[#10173A]/5">
          {integrations.length === 0 && (
            <p className="p-4 text-[12px] text-[#6C7495]">Aucune intégration configurée.</p>
          )}
          {integrations.map((item) => (
            <div key={item.key} className="p-3 flex items-center gap-3">
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                  item.ready ? 'bg-[#16a34a]/12 text-[#16a34a]' : 'bg-[#10173A]/6 text-[#6C7495]'
                }`}
              >
                {item.ready ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-[12px] text-[#10173A]">{item.label}</p>
                <p className="text-[10px] text-[#6C7495] truncate">{item.detail}</p>
              </div>
              <span
                className={`shrink-0 text-[10px] font-black px-2 py-1 rounded-full ${
                  item.ready ? 'text-[#16a34a] bg-[#16a34a]/12' : 'text-[#6C7495] bg-[#10173A]/6'
                }`}
              >
                {item.ready ? 'Actif' : 'Non configuré'}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-5">
        <div className="flex items-center gap-2 mb-2 px-1">
          <LayoutDashboard size={14} className="text-[#2F5BFF]" />
          <h2 className="text-[13px] font-black text-[#10173A]">Comptes</h2>
        </div>

        <div className="ios-card divide-y divide-[#10173A]/5">
          {loading && <p className="p-4 text-[12px] text-[#6C7495]">Chargement…</p>}
          {!loading && users.length === 0 && <p className="p-4 text-[12px] text-[#6C7495]">Aucun compte.</p>}
          {users.map((user) => (
            <div key={user.id} className="p-3 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#2F5BFF] to-[#7A4DFF] text-white flex items-center justify-center shrink-0">
                {user.role === 'ADMIN' ? <ShieldCheck size={16} /> : <Users size={16} />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-[12px] text-[#10173A] truncate">{user.name}</p>
                <p className="text-[10px] text-[#6C7495] truncate">{user.email}</p>
                <p className="text-[10px] text-[#6C7495] mt-0.5">
                  <span className="font-bold text-[#10173A]">{user.courseCount}</span> cours ·{' '}
                  <span className="font-bold text-[#2F5BFF]">{user.totalSpent.toFixed(2)} €</span>
                </p>
              </div>
              <select
                value={user.role}
                onChange={(e) => changeRole(user.id, e.target.value as Role)}
                className="field w-auto text-[11px] font-bold py-1.5 pr-7"
              >
                {(Object.keys(ROLE_LABEL) as Role[]).map((role) => (
                  <option key={role} value={role}>
                    {ROLE_LABEL[role]}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center gap-2 mb-2 px-1">
          <BookOpen size={14} className="text-[#FF7A18]" />
          <h2 className="text-[13px] font-black text-[#10173A]">Catalogue</h2>
        </div>

        <div className="ios-card divide-y divide-[#10173A]/5">
          {courses.map((course) => (
            <div key={course.id} className="p-3 flex items-center gap-3">
              <img src={course.image} alt="" className="w-11 h-11 rounded-xl object-cover shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-bold text-[12px] text-[#10173A] truncate">{course.title}</p>
                <p className="text-[10px] text-[#6C7495] truncate">
                  {course.instructor} · {course.chapters.length} chapitres
                </p>
              </div>
              <span className="shrink-0 text-[11px] font-black text-[#2F5BFF]">{course.price} €</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

const Stat = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => (
  <div className="ios-card p-3">
    <div className="flex items-center gap-1 text-[#6C7495] mb-1">
      {icon}
      <span className="text-[10px] font-bold uppercase tracking-wide">{label}</span>
    </div>
    <p className="text-xl font-black text-[#10173A] leading-none">{value}</p>
  </div>
);
