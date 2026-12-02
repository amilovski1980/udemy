// Configuration centralisée du projet.
// Toutes les intégrations sont optionnelles : sans clé, l'app reste utilisable
// en mode démo et la fonctionnalité concernée se désactive proprement.

const env = (name: string): string | undefined => {
  const raw = process.env[name];
  if (!raw) return undefined;
  const value = raw.trim();
  return value.length > 0 ? value : undefined;
};

const flag = (name: string, fallback = false): boolean => {
  const raw = env(name);
  if (raw === undefined) return fallback;
  return ['1', 'true', 'yes', 'on'].includes(raw.toLowerCase());
};

export const SITE_URL = (env('NEXT_PUBLIC_SITE_URL') ?? env('NEXT_PUBLIC_APP_URL') ?? 'http://localhost:3000').replace(/\/$/, '');

export const config = {
  site: {
    name: env('NEXT_PUBLIC_SITE_NAME') ?? 'Roadrunner',
    url: SITE_URL,
  },

  auth: {
    secret: env('AUTH_SECRET'),
    adminEmail: env('ADMIN_EMAIL'),
    adminPassword: env('ADMIN_PASSWORD'),
    get configured(): boolean {
      return Boolean(env('AUTH_SECRET'));
    },
  },

  stripe: {
    secretKey: env('STRIPE_SECRET_KEY'),
    publishableKey: env('NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY'),
    webhookSecret: env('STRIPE_WEBHOOK_SECRET'),
    currency: env('STRIPE_CURRENCY') ?? 'eur',
    get configured(): boolean {
      return Boolean(env('STRIPE_SECRET_KEY'));
    },
    get webhookConfigured(): boolean {
      return Boolean(env('STRIPE_SECRET_KEY') && env('STRIPE_WEBHOOK_SECRET'));
    },
  },

  smtp: {
    host: env('SMTP_HOST'),
    port: Number(env('SMTP_PORT') ?? 587),
    secure: flag('SMTP_SECURE', Number(env('SMTP_PORT') ?? 587) === 465),
    user: env('SMTP_USER'),
    password: env('SMTP_PASSWORD'),
    from: env('MAIL_FROM') ?? env('SMTP_USER'),
    get configured(): boolean {
      return Boolean(env('SMTP_HOST') && env('SMTP_USER') && env('SMTP_PASSWORD'));
    },
  },

  supabase: {
    url: env('SUPABASE_URL') ?? env('NEXT_PUBLIC_SUPABASE_URL'),
    serviceKey: env('SUPABASE_SERVICE_ROLE_KEY'),
    get configured(): boolean {
      return Boolean((env('SUPABASE_URL') ?? env('NEXT_PUBLIC_SUPABASE_URL')) && env('SUPABASE_SERVICE_ROLE_KEY'));
    },
  },

  payments: {
    demoMode: flag('PAYMENTS_DEMO_MODE', true),
  },
} as const;

/** État des intégrations, exposé à l'admin (aucune valeur secrète). */
export function integrationStatus() {
  return [
    { key: 'stripe', label: 'Stripe', ready: config.stripe.configured, detail: 'Paiements par carte' },
    { key: 'stripe-webhook', label: 'Webhook Stripe', ready: config.stripe.webhookConfigured, detail: 'Encaissement confirmé côté serveur' },
    { key: 'smtp', label: 'SMTP', ready: config.smtp.configured, detail: 'E-mails de confirmation' },
    { key: 'auth', label: 'Sessions', ready: config.auth.configured, detail: 'Secret de signature des cookies' },
    { key: 'supabase', label: 'Supabase', ready: config.supabase.configured, detail: 'Base de données distante' },
  ];
}
