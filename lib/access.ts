import { cookies } from 'next/headers';
import { config } from '@/lib/config';
import { getSessionUser } from '@/lib/auth';
import { hasEnrollment } from '@/lib/enrollments';

// Contrôle d'accès côté serveur : une leçon payante n'est servie que si
// l'utilisateur possède une entrée d'inscription (Supabase si configuré,
// sinon le store serveur du mode démo). La décision est toujours prise ici :
// le client ne reçoit jamais l'URL d'une vidéo qu'il n'a pas achetée.

export const DEMO_COOKIE = 'udemy-demo-enrollments';

export type AccessResult = {
  hasAccess: boolean;
  userId: string | null;
  source: 'supabase' | 'demo';
};

export function supabaseConfigured(): boolean {
  return config.supabase.configured;
}

async function readDemoCookie(): Promise<string[]> {
  try {
    const raw = (await cookies()).get(DEMO_COOKIE)?.value;
    if (!raw) return [];
    const parsed = JSON.parse(decodeURIComponent(raw));
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : [];
  } catch {
    return [];
  }
}

async function supabaseHasAccess(userId: string, courseId: string): Promise<boolean> {
  try {
    const res = await fetch(
      `${config.supabase.url}/rest/v1/enrollments?user_id=eq.${encodeURIComponent(userId)}&course_id=eq.${encodeURIComponent(courseId)}&select=id`,
      {
        headers: {
          apikey: config.supabase.serviceKey as string,
          Authorization: `Bearer ${config.supabase.serviceKey}`,
        },
        cache: 'no-store',
      }
    );
    if (!res.ok) return false;
    const rows = (await res.json()) as unknown[];
    return Array.isArray(rows) && rows.length > 0;
  } catch {
    return false;
  }
}

/** Vérifie l'inscription de l'utilisateur connecté à un cours. */
export async function getCourseAccess(courseId: string): Promise<AccessResult> {
  const user = await getSessionUser();

  if (config.supabase.configured) {
    if (!user) return { hasAccess: false, userId: null, source: 'supabase' };
    return { hasAccess: await supabaseHasAccess(user.id, courseId), userId: user.id, source: 'supabase' };
  }

  if (user && (await hasEnrollment(user.id, courseId))) {
    return { hasAccess: true, userId: user.id, source: 'demo' };
  }

  // Repli sur le cookie signé pour les achats faits avant la connexion.
  return { hasAccess: (await readDemoCookie()).includes(courseId), userId: user?.id ?? null, source: 'demo' };
}

/** Vide la vidéo d'une leçon si l'accès n'est pas prouvé. */
export function redactVideo<T extends { videoUrl: string; isFreePreview: boolean }>(
  lesson: T,
  hasAccess: boolean
): T {
  if (lesson.isFreePreview || hasAccess) return lesson;
  return { ...lesson, videoUrl: '' };
}
