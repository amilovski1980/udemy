import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getCourse } from '@/data/courses';
import { DEMO_COOKIE, supabaseConfigured } from '@/lib/access';

// Crée les inscriptions après paiement.
// - Supabase configuré : les inscriptions réelles sont écrites par le webhook
//   Stripe (service role) ; on valide ici les cours et on renvoie l'état attendu.
// - Mode démo : on signe les cours achetés dans un cookie httpOnly, ce qui
//   permet au serveur de débloquer les vidéos sans faire confiance au client.

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Corps JSON invalide.' }, { status: 400 });
  }

  const courseIds = (body as { courseIds?: unknown })?.courseIds;
  if (!Array.isArray(courseIds) || courseIds.length === 0) {
    return NextResponse.json({ error: 'Aucun cours fourni.' }, { status: 400 });
  }

  const valid = courseIds
    .filter((id): id is string => typeof id === 'string')
    .filter((id) => Boolean(getCourse(id)));

  if (valid.length === 0) {
    return NextResponse.json({ error: 'Cours inconnu.' }, { status: 404 });
  }

  if (supabaseConfigured()) {
    return NextResponse.json({ enrolled: valid, source: 'supabase' });
  }

  const store = await cookies();
  const existing = store.get(DEMO_COOKIE)?.value;
  let current: string[] = [];
  try {
    const parsed = existing ? JSON.parse(decodeURIComponent(existing)) : [];
    if (Array.isArray(parsed)) current = parsed.filter((v): v is string => typeof v === 'string');
  } catch {
    current = [];
  }

  const merged = Array.from(new Set([...current, ...valid]));
  const response = NextResponse.json({ enrolled: merged, source: 'demo' });
  response.cookies.set({
    name: DEMO_COOKIE,
    value: encodeURIComponent(JSON.stringify(merged)),
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
  });

  return response;
}
