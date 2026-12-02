import { cookies } from 'next/headers';
import { createHmac, randomBytes, scryptSync, timingSafeEqual } from 'crypto';
import { mkdir, readFile, writeFile } from 'fs/promises';
import path from 'path';

// Authentification serveur du mode démo (Supabase non configuré) :
// - mots de passe hachés en scrypt (sel par utilisateur, comparaison à temps constant)
// - session dans un cookie httpOnly signé HMAC-SHA256, jamais lisible par le client
// - comptes persistés dans .data/users.json (hors dépôt Git)

export type Role = 'STUDENT' | 'INSTRUCTOR' | 'ADMIN';

export interface StoredUser {
  id: string;
  email: string;
  name: string;
  role: Role;
  passwordHash: string;
  createdAt: string;
}

export type SafeUser = Omit<StoredUser, 'passwordHash'>;

export const SESSION_COOKIE = 'rr-session';
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7;

const DATA_DIR = path.join(process.cwd(), '.data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

const ADMIN_EMAIL = (process.env.ADMIN_EMAIL ?? 'admin@roadrunner.fr').toLowerCase();
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? 'Roadrunner2026!';
const SESSION_SECRET = process.env.AUTH_SECRET ?? 'roadrunner-dev-secret-change-me';

const toSafe = ({ passwordHash: _ignored, ...rest }: StoredUser): SafeUser => rest;

function hashPassword(password: string): string {
  const salt = randomBytes(16).toString('hex');
  const derived = scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(':');
  if (!salt || !hash) return false;
  const derived = scryptSync(password, salt, 64);
  const expected = Buffer.from(hash, 'hex');
  if (expected.length !== derived.length) return false;
  return timingSafeEqual(derived, expected);
}

const uid = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `u-${Date.now()}-${randomBytes(4).toString('hex')}`;

// ---------- Persistance ----------

let writeQueue: Promise<unknown> = Promise.resolve();

async function readUsers(): Promise<StoredUser[]> {
  try {
    const raw = await readFile(USERS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredUser[]) : [];
  } catch {
    const seeded: StoredUser[] = [
      {
        id: uid(),
        email: ADMIN_EMAIL,
        name: 'Administrateur',
        role: 'ADMIN',
        passwordHash: hashPassword(ADMIN_PASSWORD),
        createdAt: new Date().toISOString(),
      },
    ];
    await writeUsers(seeded);
    return seeded;
  }
}

async function writeUsers(users: StoredUser[]): Promise<void> {
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(USERS_FILE, JSON.stringify(users, null, 2), 'utf8');
}

function mutateUsers<T>(fn: (users: StoredUser[]) => Promise<{ users: StoredUser[]; result: T }>): Promise<T> {
  const run = writeQueue.then(async () => {
    const users = await readUsers();
    const { users: next, result } = await fn(users);
    await writeUsers(next);
    return result;
  });
  writeQueue = run.catch(() => undefined);
  return run;
}

// ---------- Session ----------

const sign = (payload: string) => createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');

function createToken(userId: string): string {
  const payload = Buffer.from(
    JSON.stringify({ sub: userId, exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS })
  ).toString('base64url');
  return `${payload}.${sign(payload)}`;
}

function readToken(token: string | undefined): string | null {
  if (!token) return null;
  const [payload, signature] = token.split('.');
  if (!payload || !signature) return null;

  const expected = Buffer.from(sign(payload));
  const given = Buffer.from(signature);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;

  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      sub?: unknown;
      exp?: unknown;
    };
    if (typeof data.sub !== 'string' || typeof data.exp !== 'number') return null;
    if (data.exp < Math.floor(Date.now() / 1000)) return null;
    return data.sub;
  } catch {
    return null;
  }
}

export async function setSession(userId: string): Promise<void> {
  const store = await cookies();
  store.set({
    name: SESSION_COOKIE,
    value: createToken(userId),
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_TTL_SECONDS,
    secure: process.env.NODE_ENV === 'production',
  });
}

export async function clearSession(): Promise<void> {
  const store = await cookies();
  store.set({ name: SESSION_COOKIE, value: '', httpOnly: true, path: '/', maxAge: 0 });
}

/** Utilisateur de la requête courante, ou null. */
export async function getSessionUser(): Promise<SafeUser | null> {
  const store = await cookies();
  const userId = readToken(store.get(SESSION_COOKIE)?.value);
  if (!userId) return null;
  const users = await readUsers();
  const user = users.find((u) => u.id === userId);
  return user ? toSafe(user) : null;
}

export async function getSessionAdmin(): Promise<SafeUser | null> {
  const user = await getSessionUser();
  return user && user.role === 'ADMIN' ? user : null;
}

// ---------- Comptes ----------

export type AuthResult = { ok: true; user: SafeUser } | { ok: false; error: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

export async function registerUser(input: {
  name: string;
  email: string;
  password: string;
  role?: Role;
}): Promise<AuthResult> {
  const name = input.name.trim();
  const email = input.email.trim().toLowerCase();

  if (name.length < 2) return { ok: false, error: 'Le nom doit contenir au moins 2 caractères.' };
  if (!EMAIL_RE.test(email)) return { ok: false, error: 'Adresse e-mail invalide.' };
  if (input.password.length < 8) {
    return { ok: false, error: 'Le mot de passe doit contenir au moins 8 caractères.' };
  }

  return mutateUsers(async (users) => {
    if (users.some((u) => u.email === email)) {
      return { users, result: { ok: false, error: 'Un compte existe déjà avec cet e-mail.' } as AuthResult };
    }
    const user: StoredUser = {
      id: uid(),
      email,
      name,
      role: input.role ?? 'STUDENT',
      passwordHash: hashPassword(input.password),
      createdAt: new Date().toISOString(),
    };
    return { users: [...users, user], result: { ok: true, user: toSafe(user) } as AuthResult };
  });
}

export async function authenticate(email: string, password: string): Promise<AuthResult> {
  const normalized = email.trim().toLowerCase();
  const users = await readUsers();
  const user = users.find((u) => u.email === normalized);
  // Message unique : on n'indique jamais si l'e-mail existe.
  if (!user || !verifyPassword(password, user.passwordHash)) {
    return { ok: false, error: 'E-mail ou mot de passe incorrect.' };
  }
  return { ok: true, user: toSafe(user) };
}

export async function listUsers(): Promise<SafeUser[]> {
  return (await readUsers()).map(toSafe).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}

export async function updateUserRole(userId: string, role: Role): Promise<SafeUser | null> {
  return mutateUsers(async (users) => {
    const target = users.find((u) => u.id === userId);
    if (!target) return { users, result: null };
    const updated: StoredUser = { ...target, role };
    return {
      users: users.map((u) => (u.id === userId ? updated : u)),
      result: toSafe(updated),
    };
  });
}
