import { NextResponse } from 'next/server';
import { config, integrationStatus } from '@/lib/config';
import { verifySmtp } from '@/lib/mailer';
import { getSessionUser } from '@/lib/auth';

// GET /api/config — état des intégrations, sans aucune valeur secrète.
// Réservé à l'administrateur pour le détail ; le résumé public se limite aux
// moyens de paiement disponibles.

export const dynamic = 'force-dynamic';

export async function GET() {
  const user = await getSessionUser();
  const isAdmin = user?.role === 'ADMIN';

  const publicInfo = {
    site: { name: config.site.name, url: config.site.url },
    stripe: { configured: config.stripe.configured, publishableKey: config.stripe.publishableKey ?? null },
    demoMode: config.payments.demoMode,
  };

  if (!isAdmin) {
    return NextResponse.json(publicInfo);
  }

  const smtp = config.smtp.configured ? await verifySmtp() : { ok: false, error: 'SMTP non configuré.' };

  return NextResponse.json({
    ...publicInfo,
    integrations: integrationStatus(),
    smtp,
  });
}
