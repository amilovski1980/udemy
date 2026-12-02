import { NextResponse } from 'next/server';
import { config } from '@/lib/config';
import { getSessionUser } from '@/lib/auth';
import { cartTotal, getStripe, resolveCart, toCents } from '@/lib/stripe';

// POST /api/checkout — ouvre une session Stripe Checkout.
// Les prix sont relus dans le catalogue serveur : le client n'envoie que des
// identifiants de cours, jamais de montant.

export async function POST(request: Request) {
  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json(
      { error: 'Stripe non configuré : renseignez STRIPE_SECRET_KEY.', configured: false },
      { status: 501 }
    );
  }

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

  const purchased = resolveCart(courseIds.filter((id): id is string => typeof id === 'string'));
  if (purchased.length === 0) {
    return NextResponse.json({ error: 'Cours inconnu ou non publié.' }, { status: 404 });
  }

  const user = await getSessionUser();
  const total = cartTotal(purchased.map((c) => c.id));

  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      customer_email: user?.email,
      line_items: purchased.map((course) => ({
        quantity: 1,
        price_data: {
          currency: config.stripe.currency,
          unit_amount: toCents(course.price),
          product_data: {
            name: course.title,
            description: course.instructor,
          },
        },
      })),
      metadata: {
        courseIds: purchased.map((c) => c.id).join(','),
        userId: user?.id ?? '',
        amount: String(total),
      },
      success_url: `${config.site.url}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${config.site.url}/cart`,
    });

    return NextResponse.json({ url: session.url, id: session.id });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Création de session impossible.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
