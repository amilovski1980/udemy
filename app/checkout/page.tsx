"use client";
import { useCartStore } from '@/lib/store/cart-store';
import { courses } from '@/data/courses';
import { CreditCard, Lock } from 'lucide-react';

export default function CheckoutPage() {
  const { items } = useCartStore();
  const cartDetails = items.map(id => courses.find(c => c.id === id)).filter(Boolean);
  const total = cartDetails.reduce((sum, course) => sum + (course?.price || 0), 0);

  return (
    <div className="p-12 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Paiement sécurisé</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <div className="bg-white p-6 border rounded-lg shadow-sm">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <CreditCard size={20} /> Informations de paiement
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nom sur la carte</label>
                <input type="text" className="w-full border p-2 rounded" placeholder="Jean Dupont" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Numéro de carte</label>
                <input type="text" className="w-full border p-2 rounded" placeholder="0000 0000 0000 0000" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Expiration</label>
                  <input type="text" className="w-full border p-2 rounded" placeholder="MM/YY" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">CVC</label>
                  <input type="text" className="w-full border p-2 rounded" placeholder="123" />
                </div>
              </div>
            </div>
            <button className="w-full bg-udemy-purple text-white py-3 font-bold rounded mt-6 hover:bg-purple-700 transition flex items-center justify-center gap-2">
              <Lock size={18} /> Payer {total.toFixed(2)} €
            </button>
          </div>
        </div>
        <div className="bg-gray-50 p-6 rounded-lg h-fit">
          <h2 className="text-lg font-bold mb-4">Récapitulatif</h2>
          <div className="space-y-3 mb-4">
            {cartDetails.map(course => (
              <div key={course?.id} className="flex justify-between text-sm">
                <span>{course?.title}</span>
                <span className="font-bold">{course?.price} €</span>
              </div>
            ))}
          </div>
          <div className="border-t pt-4 flex justify-between text-xl font-bold">
            <span>Total</span>
            <span>{total.toFixed(2)} €</span>
          </div>
        </div>
      </div>
    </div>
  );
}
