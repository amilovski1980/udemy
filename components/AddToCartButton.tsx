"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle, ShoppingCart, Zap } from 'lucide-react';
import { useCartStore } from '@/lib/store/cart-store';
import { useEnrollmentStore } from '@/lib/store/enrollment-store';

interface AddToCartButtonProps {
  courseId: string;
  courseSlug: string;
}

export default function AddToCartButton({ courseId, courseSlug }: AddToCartButtonProps) {
  const { items, addToCart } = useCartStore();
  const { isEnrolled } = useEnrollmentStore();
  const [mounted, setMounted] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleAdd = () => {
    const alreadyInCart = items.includes(courseId);
    addToCart(courseId);
    setToast(alreadyInCart ? 'Déjà dans le panier' : 'Ajouté au panier ✓');
  };

  // Avant hydratation le localStorage est inconnu : rendu neutre pour éviter le mismatch SSR
  if (!mounted) {
    return (
      <button
        disabled
        className="liquid-button w-full rr-cta text-white py-3.5 font-bold text-sm rounded-2xl mb-2 opacity-60 cursor-wait"
      >
        Chargement…
      </button>
    );
  }

  if (isEnrolled(courseId)) {
    return (
      <Link
        href={`/learn/${courseSlug}`}
        className="liquid-button w-full bg-gradient-to-br from-[#FF7A18] to-[#FFB703] text-white py-3.5 font-bold text-sm rounded-2xl mb-2 flex items-center justify-center gap-2 shadow-lg shadow-[#FF7A18]/30"
      >
        <CheckCircle size={18} /> Accéder au cours
      </Link>
    );
  }

  const inCart = items.includes(courseId);

  return (
    <div className="space-y-2 mb-2 relative">
      <Link
        href="/checkout"
        onClick={handleAdd}
        className="liquid-button w-full rr-cta text-white py-3.5 font-bold text-sm rounded-2xl flex items-center justify-center gap-2"
      >
        <Zap size={18} /> Acheter maintenant
      </Link>
      <button
        onClick={handleAdd}
        disabled={inCart}
        className={`liquid-button w-full py-3.5 font-bold text-sm rounded-2xl flex items-center justify-center gap-2 ${
          inCart ? 'glass-soft text-[#6C7495] cursor-default' : 'glass-soft text-[#2F5BFF]'
        }`}
      >
        <ShoppingCart size={18} />
        {inCart ? 'Déjà dans le panier' : 'Ajouter au panier'}
      </button>

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed left-1/2 -translate-x-1/2 bottom-28 z-[60] glass rounded-2xl px-4 py-2.5 text-xs font-bold text-[#10173A] shadow-lg whitespace-nowrap badge-pop pointer-events-none"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
