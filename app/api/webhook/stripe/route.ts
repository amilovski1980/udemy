import { NextResponse } from 'next/server';
import type Stripe from 'stripe';
import { config } from '@/lib/config';
import { getStripe, resolveCart } from '@/lib/stripe';
import { addEnrollments } from '@/lib/enrollments';
import { getSessionUser } from '@/lib/auth';
import { sendEnrollmentMail } from '@/lib/mailer';

// POST /api/webhook/stripe — source de vérité de l'achat.
// La signature est vérifiée avec STRIPE_WEBHOOK_SECRET : une requête non
// signée ne peut pas débloquer de cours.

export const dynamic = 'force-dynamic';

async function handleCompleted(session: Stripe.Checkout.Session) {
  const courseIds = (session.metadata?.courseIds ?? '').split(',').filter(Boolean);
  const purchased = resolveCart(courseIds);
  if (purchased.length === 0) return;

  const email = session.customer_details?.email ?? session.customer_email ?? undefined;
  const userId = session.metadata?.userId || (await getSessionUser())?.id || email;

  if (!userId) {
    console.error('[stripe] paiement sans identité, session', session.id);
    return;
  }

  const added = await addEnrollments(
    purchased.map((course) => ({
      userId,
      courseId: course.id,
      amount: course.price,
      source: 'stripe' as const,
      sessionId: session.id,
    }))
  );

  if (added.length > 0 && email) {
    const name = session.customer_details?.name ?? email.split('@')[0];
    await sendEnrollmentMail(
      email,
      name,
      purchased.map((course) => ({ title: course.title, price: course.price }))
    );
  }
}

export async function POST(request: Request) {
  const stripe = getStripe();
  if (!stripe || !config.stripe.webhookConfigured) {
    return NextResponse.json({ error: 'Webhook Stripe non configuré.' }, { status: 501 });
  }

  const signature = request.headers.get('stripe-signature');
  if (!signature) {
    return NextResponse.json({ error: 'Signature manquante.' }, { status: 400 });
  }

  const payload = await request.text();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(payload, signature, config.stripe.webhookSecret as string);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Signature invalide.';
    return NextResponse.json({ error: message }, { status: 400 });
  }

  try {
    if (event.type === 'checkout.session.completed') {
      await handleCompleted(event.data.object as Stripe.Checkout.Session);
    }
  } catch (error) {
    console.error('[stripe] traitement impossible', error);
    return NextResponse.json({ error: 'Traitement impossible.' }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}
