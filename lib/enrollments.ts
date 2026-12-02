import { mkdir, readFile, writeFile } from 'fs/promises';
import path from 'path';

// Inscriptions persistées côté serveur (mode démo, hors dépôt Git).
// Sans Supabase configuré, c'est ce fichier qui fait autorité pour débloquer
// les vidéos : le cookie client n'est qu'un cache d'affichage.

export interface StoredEnrollment {
  userId: string;
  courseId: string;
  enrolledAt: string;
  amount: number;
  source: 'stripe' | 'demo';
  sessionId?: string;
}

const DATA_DIR = path.join(process.cwd(), '.data');
const FILE = path.join(DATA_DIR, 'enrollments.json');

let queue: Promise<unknown> = Promise.resolve();

async function readAll(): Promise<StoredEnrollment[]> {
  try {
    const parsed = JSON.parse(await readFile(FILE, 'utf8'));
    return Array.isArray(parsed) ? (parsed as StoredEnrollment[]) : [];
  } catch {
    return [];
  }
}

async function writeAll(rows: StoredEnrollment[]): Promise<void> {
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(FILE, JSON.stringify(rows, null, 2), 'utf8');
}

export async function listEnrollments(userId?: string): Promise<StoredEnrollment[]> {
  const rows = await readAll();
  return userId ? rows.filter((row) => row.userId === userId) : rows;
}

export async function hasEnrollment(userId: string, courseId: string): Promise<boolean> {
  const rows = await readAll();
  return rows.some((row) => row.userId === userId && row.courseId === courseId);
}

/**
 * Enregistre un achat. Idempotent : rejouer un webhook Stripe ne crée pas
 * de doublon, la clé étant (userId, courseId).
 */
export function addEnrollments(entries: Omit<StoredEnrollment, 'enrolledAt'>[]): Promise<StoredEnrollment[]> {
  const run = queue.then(async () => {
    const rows = await readAll();
    const added: StoredEnrollment[] = [];

    for (const entry of entries) {
      if (rows.some((r) => r.userId === entry.userId && r.courseId === entry.courseId)) continue;
      const row: StoredEnrollment = { ...entry, enrolledAt: new Date().toISOString() };
      rows.push(row);
      added.push(row);
    }

    if (added.length > 0) await writeAll(rows);
    return added;
  });

  queue = run.catch(() => undefined);
  return run;
}
