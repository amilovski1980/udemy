import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getCourse } from '@/data/courses';
import { DEMO_COOKIE, supabaseConfigured } from '@/lib/access';
import { config } from '@/lib/config';
import { getSessionUser } from '@/lib/auth';
import { addEnrollments } from '@/lib/enrollments';
import { sendEnrollmentMail } from '@/lib/mailer';

// Enregistre un achat.
// - Stripe configuré : le client doit passer par /api/checkout puis par le
//   webhook signé ; cette route refuse alors de créditer quoi que ce soit.
// - Mode démo : l'achat est inscrit côté serveur (fichier .data) et signé
//   dans un cookie httpOnly, ce qui débloque les vidéos sans faire confiance
//   au navigateur.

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

  if (!config.payments.demoMode) {
    return NextResponse.json(
      { error: 'Paiement réel activé : utilisez Stripe Checkout.', checkout: '/api/checkout' },
      { status: 402 }
    );
  }

  if (supabaseConfigured()) {
    return NextResponse.json({ enrolled: valid, source: 'supabase' });
  }

  const user = await getSessionUser();

  if (user) {
    const purchased = valid
      .map((id) => getCourse(id))
      .filter((course): course is NonNullable<ReturnType<typeof getCourse>> => Boolean(course));

    const added = await addEnrollments(
      purchased.map((course) => ({
        userId: user.id,
        courseId: course.id,
        amount: course.price,
        source: 'demo' as const,
      }))
    );

    if (added.length > 0) {
      await sendEnrollmentMail(
        user.email,
        user.name,
        purchased.map((course) => ({ title: course.title, price: course.price }))
      );
    }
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
  const response = NextResponse.json({ enrolled: merged, source: 'demo', persisted: Boolean(user) });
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
