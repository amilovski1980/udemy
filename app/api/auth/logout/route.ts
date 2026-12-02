import { NextResponse } from 'next/server';
import { clearSession } from '@/lib/auth';

// POST /api/auth/logout — supprime le cookie de session.

export async function POST() {
  await clearSession();
  return NextResponse.json({ ok: true });
}
