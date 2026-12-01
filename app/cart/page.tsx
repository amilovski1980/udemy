"use client";
import { useCartStore } from '@/lib/store/cart-store';
import { courses } from '@/data/courses';
import { Trash2, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function CartPage() {
  const { items, removeFromCart } = useCartStore();

  const cartDetails = items.map(id => courses.find(c => c.id === id)).filter(Boolean);
  const total = cartDetails.reduce((sum, course) => sum + (course?.price || 0), 0);

  if (items.length === 0) {
    return (
      <div className="p-12 text-center">
        <h1 className="text-3xl font-bold mb-4">Votre panier est vide</h1>
        <Link href="/courses" className="text-udemy-purple font-bold hover:underline">
          Parcourir les cours
        </Link>
      </div>
    );
  }

  return (
    <div className="p-12 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Panier</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-4">
          {cartDetails.map((course, index) => (
            <div key={`${course?.id}-${index}`} className="flex gap-4 border-b pb-4">
              <img src={course?.image} className="w-24 h-20 object-cover rounded" alt={course?.title} />
              <div className="flex-1">
                <h3 className="font-bold">{course?.title}</h3>
                <p className="text-sm text-gray-500">{course?.instructor}</p>
              </div>
              <div className="text-right">
                <div className="font-bold mb-2">{course?.price} €</div>
                <button 
                  onClick={() => removeFromCart(course?.id || '')}
                  className="text-red-500 hover:text-red-700 transition"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-gray-50 p-6 rounded-lg h-fit">
          <h2 className="text-xl font-bold mb-4">Sous-total</h2>
          <div className="flex justify-between text-2xl font-bold mb-6">
            <span>Total</span>
            <span>{total.toFixed(2)} €</span>
          </div>
          <Link href="/checkout" className="w-full bg-udemy-purple text-white py-3 font-bold text-center block rounded hover:bg-purple-700 transition flex items-center justify-center gap-2">
            Passer la commande <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </div>
  );
}
