import { NextResponse } from 'next/server';
import { setSession, registerUser } from '@/lib/auth';
import { sendWelcomeMail } from '@/lib/mailer';

// POST /api/auth/register — crée un compte étudiant et ouvre la session.

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Corps JSON invalide.' }, { status: 400 });
  }

  const { name, email, password } = (body ?? {}) as {
    name?: unknown;
    email?: unknown;
    password?: unknown;
  };

  if (typeof name !== 'string' || typeof email !== 'string' || typeof password !== 'string') {
    return NextResponse.json({ error: 'Nom, e-mail et mot de passe sont requis.' }, { status: 400 });
  }

  const result = await registerUser({ name, email, password, role: 'STUDENT' });
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  await setSession(result.user.id);
  // Non bloquant : un SMTP absent ou en erreur ne fait pas échouer l'inscription.
  await sendWelcomeMail(result.user.email, result.user.name);

  return NextResponse.json({ user: result.user });
}
