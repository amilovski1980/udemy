import nodemailer, { type Transporter } from 'nodemailer';
import { config } from '@/lib/config';

// Envoi d'e-mails transactionnels.
// Sans SMTP configuré, le mail est écrit dans les logs du serveur et l'appel
// renvoie { skipped: true } : aucun échec bloquant pour le parcours d'achat.

let transporter: Transporter | null = null;

function getTransporter(): Transporter | null {
  if (!config.smtp.configured) return null;
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: config.smtp.host as string,
      port: config.smtp.port,
      secure: config.smtp.secure,
      auth: {
        user: config.smtp.user as string,
        pass: config.smtp.password as string,
      },
    });
  }
  return transporter;
}

export type Mail = { to: string; subject: string; text: string; html?: string };
export type MailResult = { sent: boolean; skipped: boolean; error?: string };

export async function sendMail(mail: Mail): Promise<MailResult> {
  const transport = getTransporter();

  if (!transport) {
    console.info('[mail:dry-run]', mail.to, '—', mail.subject);
    return { sent: false, skipped: true };
  }

  try {
    await transport.sendMail({
      from: config.smtp.from ?? 'no-reply@localhost',
      to: mail.to,
      subject: mail.subject,
      text: mail.text,
      html: mail.html ?? `<pre style="font-family:inherit">${mail.text}</pre>`,
    });
    return { sent: true, skipped: false };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Envoi impossible.';
    console.error('[mail:error]', message);
    return { sent: false, skipped: false, error: message };
  }
}

export async function sendWelcomeMail(to: string, name: string): Promise<MailResult> {
  return sendMail({
    to,
    subject: `Bienvenue sur ${config.site.name}`,
    text: `Bonjour ${name},\n\nVotre compte ${config.site.name} est créé.\n\nÀ bientôt,\nL'équipe ${config.site.name}`,
  });
}

export async function sendEnrollmentMail(
  to: string,
  name: string,
  purchased: { title: string; price: number }[]
): Promise<MailResult> {
  const lines = purchased.map((c) => `- ${c.title} (${c.price.toFixed(2)} €)`).join('\n');
  const total = purchased.reduce((sum, c) => sum + c.price, 0);

  return sendMail({
    to,
    subject: 'Vos cours sont disponibles',
    text: `Bonjour ${name},\n\nMerci pour votre achat.\n\n${lines}\n\nTotal : ${total.toFixed(2)} €\n\nAccéder à votre espace : ${config.site.url}/dashboard\n\nL'équipe ${config.site.name}`,
  });
}

/** Vérifie les identifiants SMTP sans envoyer de message. */
export async function verifySmtp(): Promise<{ ok: boolean; error?: string }> {
  const transport = getTransporter();
  if (!transport) return { ok: false, error: 'SMTP non configuré.' };
  try {
    await transport.verify();
    return { ok: true };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : 'Vérification impossible.' };
  }
}
