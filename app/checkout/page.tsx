"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCartStore } from '@/lib/store/cart-store';
import { useEnrollmentStore } from '@/lib/store/enrollment-store';
import { courses } from '@/data/courses';
import { CreditCard, Lock, CheckCircle, ShieldCheck, ExternalLink } from 'lucide-react';

interface PaymentConfig {
  stripe: { configured: boolean };
  demoMode: boolean;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clearCart } = useCartStore();
  const { enroll } = useEnrollmentStore();
  const [status, setStatus] = useState<'idle' | 'processing' | 'done'>('idle');
  const [error, setError] = useState<string | null>(null);
  const [payment, setPayment] = useState<PaymentConfig | null>(null);

  const cartDetails = items.map((id) => courses.find((c) => c.id === id)).filter(Boolean);
  const total = cartDetails.reduce((sum, course) => sum + (course?.price || 0), 0);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/api/config', { cache: 'no-store' });
        const data = (await res.json()) as PaymentConfig;
        if (!cancelled) setPayment(data);
      } catch {
        if (!cancelled) setPayment({ stripe: { configured: false }, demoMode: true });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const stripeReady = payment?.stripe.configured ?? false;

  const payWithStripe = async (ids: string[]) => {
    setError(null);
    setStatus('processing');
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseIds: ids }),
      });
      const data = (await res.json()) as { url?: string; error?: string };

      if (!res.ok || !data.url) {
        setStatus('idle');
        setError(data.error ?? 'Stripe indisponible pour le moment.');
        return;
      }

      // Le panier n'est vidé qu'au retour de Stripe (page /checkout/success).
      window.location.href = data.url;
    } catch {
      setStatus('idle');
      setError('Réseau indisponible, réessayez.');
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status !== 'idle') return;
    if (cartDetails.length === 0) {
      setError('Votre panier est vide.');
      return;
    }

    const ids = cartDetails.map((c) => c!.id);

    if (stripeReady) {
      await payWithStripe(ids);
      return;
    }

    const form = new FormData(e.currentTarget);
    const card = String(form.get('card') || '').replace(/\s/g, '');
    const expiry = String(form.get('expiry') || '').trim();
    const cvc = String(form.get('cvc') || '').trim();

    // Mode démo : validation locale, aucune donnée bancaire n'est transmise.
    if (!/^\d{12,19}$/.test(card)) {
      setError('Numéro de carte invalide.');
      return;
    }
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) {
      setError("Date d'expiration invalide (MM/AA).");
      return;
    }
    if (!/^\d{3,4}$/.test(cvc)) {
      setError('CVC invalide.');
      return;
    }

    setError(null);
    setStatus('processing');

    try {
      // Le serveur enregistre l'achat : c'est lui qui débloquera les vidéos.
      const res = await fetch('/api/enroll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseIds: ids }),
      });

      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error ?? 'Le paiement a échoué.');
      }

      ids.forEach((id) => enroll(id));
      clearCart();
      setStatus('done');
      router.push('/dashboard');
      router.refresh();
    } catch (err) {
      setStatus('idle');
      setError(err instanceof Error ? err.message : 'Le paiement a échoué.');
    }
  };

  if (status === 'done') {
    return (
      <div className="pt-16 text-center animate-in fade-in duration-500">
        <div className="w-20 h-20 mx-auto rounded-full rr-cta-warm flex items-center justify-center mb-4 shadow-xl shadow-[#FF7A18]/30">
          <CheckCircle size={40} className="text-white" />
        </div>
        <h1 className="text-2xl font-black text-[#10173A] mb-2">Paiement accepté</h1>
        <p className="text-sm text-[#6C7495]">Vos cours sont disponibles dans votre espace.</p>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-500">
      <h1 className="text-2xl font-black text-[#10173A] mb-1 pt-2">Paiement sécurisé</h1>
      <p className="text-xs text-[#6C7495] mb-5 flex items-center gap-1">
        <ShieldCheck size={12} />
        {stripeReady ? 'Redirection vers Stripe Checkout' : 'Mode démo — paiement simulé'}
      </p>

      <form onSubmit={handleSubmit} className="ios-card p-5 mb-4">
        <h2 className="text-sm font-bold mb-4 flex items-center gap-2 text-[#10173A]">
          <CreditCard size={16} className="text-[#2F5BFF]" /> Informations de paiement
        </h2>

        {stripeReady ? (
          <div className="glass-soft p-4 text-[12px] text-[#3A4166] leading-relaxed">
            Vous allez être redirigé vers la page de paiement sécurisée Stripe.
            <br />
            Aucune donnée de carte ne transite par ce site.
          </div>
        ) : (
          <div className="space-y-3">
            <Field label="Nom sur la carte">
              <input name="name" required type="text" placeholder="Jean Dupont" className="field" />
            </Field>
            <Field label="Numéro de carte">
              <input name="card" required inputMode="numeric" placeholder="4242 4242 4242 4242" className="field" />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Expiration">
                <input name="expiry" required placeholder="MM/AA" className="field" />
              </Field>
              <Field label="CVC">
                <input name="cvc" required inputMode="numeric" placeholder="123" className="field" />
              </Field>
            </div>
          </div>
        )}

        {error && <p className="text-xs text-[#D92B2B] mt-3 font-semibold">{error}</p>}

        <button
          type="submit"
          disabled={status === 'processing' || cartDetails.length === 0}
          className="liquid-button w-full rr-cta text-white py-3.5 font-bold text-sm rounded-2xl mt-4 flex items-center justify-center gap-2 disabled:opacity-60"
        >
          {stripeReady ? <ExternalLink size={16} /> : <Lock size={16} />}
          {status === 'processing'
            ? 'Traitement…'
            : stripeReady
              ? `Payer ${total.toFixed(2)} € avec Stripe`
              : `Payer ${total.toFixed(2)} €`}
        </button>

        <p className="text-[10px] text-[#6C7495] mt-3 text-center">
          {stripeReady
            ? 'Encaissement et confirmation gérés par Stripe.'
            : 'Paiement simulé : aucun débit réel, aucune donnée bancaire transmise.'}
        </p>
      </form>

      <div className="ios-card p-5">
        <h2 className="text-sm font-bold mb-3 text-[#10173A]">Récapitulatif</h2>
        <div className="space-y-2 mb-3">
          {cartDetails.length === 0 && (
            <p className="text-xs text-[#6C7495]">
              Panier vide,{' '}
              <Link href="/courses" className="text-[#2F5BFF] font-bold">
                voir les cours
              </Link>
              .
            </p>
          )}
          {cartDetails.map((course) => (
            <div key={course?.id} className="flex justify-between text-xs text-[#3A4166] gap-3">
              <span className="truncate">{course?.title}</span>
              <span className="font-bold shrink-0">{course?.price} €</span>
            </div>
          ))}
        </div>
        <div className="border-t border-white/60 pt-3 flex justify-between text-[#10173A] font-black text-sm">
          <span>Total</span>
          <span>{total.toFixed(2)} €</span>
        </div>
      </div>
    </div>
  );
}

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <label className="block">
    <span className="block text-[10px] font-bold uppercase tracking-wide text-[#6C7495] mb-1">{label}</span>
    {children}
  </label>
);
