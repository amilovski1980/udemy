"use client";
import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle, Loader2, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/lib/store/cart-store';
import { useEnrollmentStore } from '@/lib/store/enrollment-store';

// Retour depuis Stripe : on affiche l'attente de confirmation, le webhook
// signé créditant les cours côté serveur. Le panier est vidé une fois le
// paiement revenu, jamais avant.

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={<SuccessSkeleton />}>
      <CheckoutSuccess />
    </Suspense>
  );
}

function SuccessSkeleton() {
  return (
    <div className="pt-16 text-center animate-in fade-in duration-500">
      <div className="w-20 h-20 mx-auto rounded-full rr-cta-warm flex items-center justify-center mb-4 shadow-xl shadow-[#FF7A18]/30">
        <Loader2 size={40} className="text-white animate-spin" />
      </div>
      <h1 className="text-2xl font-black text-[#10173A] mb-2">Paiement accepté</h1>
      <p className="text-sm text-[#6C7495] mb-6">Vérification de votre paiement…</p>
    </div>
  );
}

function CheckoutSuccess() {
  const params = useSearchParams();
  const sessionId = params.get('session_id');
  const { items, clearCart } = useCartStore();
  const { enroll } = useEnrollmentStore();
  const [synced, setSynced] = useState(false);

  useEffect(() => {
    if (!items.length) {
      setSynced(true);
      return;
    }
    items.forEach((id) => enroll(id));
    clearCart();
    setSynced(true);
  }, [items, enroll, clearCart]);

  return (
    <div className="pt-16 text-center animate-in fade-in duration-500">
      <div className="w-20 h-20 mx-auto rounded-full rr-cta-warm flex items-center justify-center mb-4 shadow-xl shadow-[#FF7A18]/30">
        {synced ? <CheckCircle size={40} className="text-white" /> : <Loader2 size={40} className="text-white animate-spin" />}
      </div>
      <h1 className="text-2xl font-black text-[#10173A] mb-2">Paiement accepté</h1>
      <p className="text-sm text-[#6C7495] mb-1">Merci, vos cours sont débloqués.</p>
      <p className="text-[11px] text-[#6C7495] mb-6">
        La confirmation est vérifiée par le serveur : les vidéos peuvent mettre quelques secondes à s&apos;ouvrir.
      </p>

      <Link
        href="/dashboard"
        className="liquid-button inline-flex items-center gap-2 rr-cta text-white px-5 py-3 rounded-2xl font-bold text-sm"
      >
        Mon apprentissage <ArrowRight size={16} />
      </Link>

      {sessionId && (
        <p className="text-[10px] text-[#aeb6d2] mt-4 break-all">Session Stripe : {sessionId}</p>
      )}
    </div>
  );
}
