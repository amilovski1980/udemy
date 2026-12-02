import Stripe from 'stripe';
import { config } from '@/lib/config';
import { courses } from '@/data/courses';

// Enveloppe Stripe : le prix n'est jamais celui envoyé par le client,
// il est relu dans le catalogue serveur à partir des identifiants de cours.

let client: Stripe | null = null;

export function getStripe(): Stripe | null {
  if (!config.stripe.configured) return null;
  if (!client) {
    client = new Stripe(config.stripe.secretKey as string);
  }
  return client;
}

export function resolveCart(courseIds: string[]) {
  const unique = Array.from(new Set(courseIds));
  return unique
    .map((id) => courses.find((c) => c.id === id))
    .filter((course): course is (typeof courses)[number] => Boolean(course) && course!.isPublished);
}

export function cartTotal(courseIds: string[]): number {
  return resolveCart(courseIds).reduce((sum, course) => sum + course.price, 0);
}

/** Montant en centimes, seule unité acceptée par Stripe. */
export function toCents(amount: number): number {
  return Math.round(amount * 100);
}
