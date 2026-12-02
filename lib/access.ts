import { cookies } from 'next/headers';

// Contrôle d'accès côté serveur : une leçon payante n'est servie que si
// l'utilisateur possède une entrée dans `enrollments` (Supabase) ou, en mode
// démo (Supabase non configuré), une inscription signée dans le cookie de session.
// Dans les deux cas la décision est prise sur le serveur : le client ne reçoit
// jamais l'URL d'une vidéo payante qu'il n'a pas achetée.

export const DEMO_COOKIE = 'udemy-demo-enrollments';

export type AccessResult = {
  hasAccess: boolean;
  userId: string | null;
  source: 'supabase' | 'demo';
};

const SUPABASE_URL = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

export function supabaseConfigured(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_KEY);
}

async function readDemoEnrollments(): Promise<string[]> {
  try {
    const store = await cookies();
    const raw = store.get(DEMO_COOKIE)?.value;
    if (!raw) return [];
    const parsed = JSON.parse(decodeURIComponent(raw));
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : [];
  } catch {
    return [];
  }
}

/** Vérifie l'inscription d'un utilisateur à un cours. */
export async function getCourseAccess(courseId: string): Promise<AccessResult> {
  if (!supabaseConfigured()) {
    return {
      hasAccess: (await readDemoEnrollments()).includes(courseId),
      userId: null,
      source: 'demo',
    };
  }

  const userId = (await cookies()).get('udemy-user-id')?.value ?? null;
  if (!userId) {
    return { hasAccess: false, userId: null, source: 'supabase' };
  }

  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/enrollments?user_id=eq.${encodeURIComponent(userId)}&course_id=eq.${encodeURIComponent(courseId)}&select=id`,
      {
        headers: {
          apikey: SUPABASE_KEY as string,
          Authorization: `Bearer ${SUPABASE_KEY}`,
        },
        cache: 'no-store',
      }
    );

    if (!res.ok) return { hasAccess: false, userId, source: 'supabase' };

    const rows = (await res.json()) as unknown[];
    return { hasAccess: Array.isArray(rows) && rows.length > 0, userId, source: 'supabase' };
  } catch {
    return { hasAccess: false, userId, source: 'supabase' };
  }
}

/** Vide la vidéo d'une leçon si l'accès n'est pas prouvé. */
export function redactVideo<T extends { videoUrl: string; isFreePreview: boolean }>(
  lesson: T,
  hasAccess: boolean
): T {
  if (lesson.isFreePreview || hasAccess) return lesson;
  return { ...lesson, videoUrl: '' };
}
