import { redirect } from 'next/navigation';
import { getSessionUser } from '@/lib/auth';
import AdminPanel from './AdminPanel';

// La page est rendue côté serveur : un visiteur sans session ADMIN est renvoyé
// vers /login avant que le moindre composant du panneau ne soit envoyé.

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const user = await getSessionUser();
  if (!user) redirect('/login');
  if (user.role !== 'ADMIN') redirect('/dashboard');

  return <AdminPanel adminName={user.name} adminEmail={user.email} />;
}
