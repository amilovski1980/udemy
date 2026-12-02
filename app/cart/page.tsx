"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/lib/store/cart-store';
import { courses } from '@/data/courses';

export default function CartPage() {
  const { items, removeFromCart } = useCartStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const cartDetails = items.map((id) => courses.find((c) => c.id === id)).filter(Boolean);
  const total = cartDetails.reduce((sum, course) => sum + (course?.price || 0), 0);

  if (!mounted) {
    return <div className="pt-12 text-center text-[#6C7495] text-sm">Chargement…</div>;
  }

  if (items.length === 0) {
    return (
      <div className="pt-12 animate-in fade-in duration-500">
        <div className="ios-card p-8 text-center">
          <ShoppingBag size={36} className="mx-auto text-[#C3CBE6] mb-3" />
          <h1 className="text-lg font-black text-[#10173A] mb-1">Votre panier est vide</h1>
          <p className="text-sm text-[#6C7495] mb-5">Ajoutez un cours pour commencer.</p>
          <Link
            href="/courses"
            className="liquid-button inline-flex items-center gap-2 rr-cta text-white px-5 py-3 rounded-2xl font-bold text-sm"
          >
            Parcourir les cours <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-500">
      <h1 className="text-3xl font-black text-[#10173A] tracking-tight mb-5 pt-2">Panier</h1>

      <div className="space-y-3 mb-5">
        {cartDetails.map((course) => (
          <div key={course!.id} className="ios-card p-3 flex gap-3 items-center">
            <img src={course!.image} className="w-16 h-16 object-cover rounded-2xl shrink-0" alt={course!.title} />
            <div className="flex-1 min-w-0">
              <p className="font-bold text-[13px] text-[#10173A] leading-tight truncate">{course!.title}</p>
              <p className="text-[10px] text-[#6C7495]">{course!.instructor}</p>
              <p className="font-black text-sm text-[#10173A] mt-1">{course!.price} €</p>
            </div>
            <button
              onClick={() => removeFromCart(course!.id)}
              aria-label="Retirer du panier"
              className="shrink-0 p-2 text-[#FF7A18] bg-[#FF7A18]/10 rounded-xl active:scale-90 transition"
            >
              <Trash2 size={15} />
            </button>
          </div>
        ))}
      </div>

      <div className="ios-card p-5">
        <div className="flex justify-between text-base font-black text-[#10173A] mb-4">
          <span>Total</span>
          <span>{total.toFixed(2)} €</span>
        </div>
        <Link
          href="/checkout"
          className="liquid-button w-full rr-cta text-white py-3.5 font-bold text-sm rounded-2xl flex items-center justify-center gap-2"
        >
          Passer la commande <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
}
