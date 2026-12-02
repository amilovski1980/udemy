import { NextResponse } from 'next/server';
import { getSessionUser, listUsers, updateUserRole, type Role } from '@/lib/auth';
import { listEnrollments } from '@/lib/enrollments';

// Gestion des comptes réservée à l'administrateur.
// La vérification est faite ici, côté serveur : le client ne peut pas la contourner.

export const dynamic = 'force-dynamic';

const ROLES: Role[] = ['STUDENT', 'INSTRUCTOR', 'ADMIN'];

export async function GET() {
  const admin = await getSessionUser();
  if (!admin || admin.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Accès refusé.' }, { status: 403 });
  }

  const users = await listUsers();
  const enrollments = await listEnrollments();

  // Comptage par compte : cours achetés et montant dépensé, calculés côté serveur.
  const accounts = users.map((user) => {
    const owned = enrollments.filter((row) => row.userId === user.id);
    return {
      ...user,
      courseCount: owned.length,
      totalSpent: Number(owned.reduce((sum, row) => sum + (row.amount ?? 0), 0).toFixed(2)),
    };
  });

  return NextResponse.json({
    users: accounts,
    totals: {
      accounts: accounts.length,
      enrollments: enrollments.length,
      revenue: Number(enrollments.reduce((sum, row) => sum + (row.amount ?? 0), 0).toFixed(2)),
    },
  });
}

export async function PATCH(request: Request) {
  const admin = await getSessionUser();
  if (!admin || admin.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Accès refusé.' }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Corps JSON invalide.' }, { status: 400 });
  }

  const { userId, role } = (body ?? {}) as { userId?: unknown; role?: unknown };
  if (typeof userId !== 'string' || typeof role !== 'string' || !ROLES.includes(role as Role)) {
    return NextResponse.json({ error: 'Rôle invalide.' }, { status: 400 });
  }

  const updated = await updateUserRole(userId, role as Role);
  if (!updated) {
    return NextResponse.json({ error: 'Compte introuvable.' }, { status: 404 });
  }

  return NextResponse.json({ user: updated });
}
