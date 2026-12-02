import { NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';

// GET /api/auth/me — utilisateur de la session courante.

export const dynamic = 'force-dynamic';

export async function GET() {
  const user = await getSessionUser();
  return NextResponse.json({ user });
}
