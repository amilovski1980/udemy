import { NextResponse } from 'next/server';
import { authenticate, setSession } from '@/lib/auth';

// POST /api/auth/login — vérifie les identifiants et ouvre la session.

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Corps JSON invalide.' }, { status: 400 });
  }

  const { email, password } = (body ?? {}) as { email?: unknown; password?: unknown };
  if (typeof email !== 'string' || typeof password !== 'string' || !email || !password) {
    return NextResponse.json({ error: 'E-mail et mot de passe sont requis.' }, { status: 400 });
  }

  const result = await authenticate(email, password);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 401 });
  }

  await setSession(result.user.id);
  return NextResponse.json({ user: result.user });
}
