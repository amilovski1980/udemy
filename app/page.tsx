"use client";
import { courses } from '@/data/courses';
import { ShoppingCart, Search, User } from 'lucide-react';
import { useCartStore } from '@/lib/store/cart-store';

export default function HomePage() {
  const { items, addToCart } = useCartStore();

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-3 border-b sticky top-0 bg-white z-50">
        <div className="text-2xl font-bold text-udemy-purple">UdemyClone</div>
        <div className="flex-1 mx-8 relative">
          <input type="text" placeholder="Rechercher..." className="w-full border rounded-full py-2 px-10 bg-gray-100" />
          <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
        </div>
        <div className="flex items-center gap-6">
          <div className="relative cursor-pointer">
            <ShoppingCart size={24} />
            <span className="absolute -top-2 -right-2 bg-udemy-purple text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{items.length}</span>
          </div>
          <User size={24} className="cursor-pointer" />
        </div>
      </nav>

      {/* Hero */}
      <section className="relative h-[400px] bg-gray-200 flex items-center px-12">
        <div className="z-10 bg-white p-8 shadow-xl max-w-md">
          <h1 className="text-4xl font-bold mb-4">Apprenez sans limites</h1>
          <p className="text-lg text-gray-600">Découvrez des cours en ligne pour booster votre carrière.</p>
        </div>
        <img src="https://picsum.photos/seed/hero/1200/400" className="absolute inset-0 w-full h-full object-cover" alt="Hero" />
      </section>

      {/* Course Grid */}
      <main className="p-12">
        <h2 className="text-3xl font-bold mb-8">Nos meilleurs cours</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {courses.map(course => (
            <div key={course.id} className="border p-4 hover:shadow-lg transition cursor-pointer group">
              <img src={course.image} className="w-full h-40 object-cover mb-4" alt={course.title} />
              <h3 className="font-bold text-lg leading-tight mb-1">{course.title}</h3>
              <p className="text-sm text-gray-500 mb-2">{course.instructor}</p>
              <div className="flex items-center gap-1 text-yellow-500 font-bold mb-2">
                <span>{course.rating}</span>
                <span className="text-gray-400 text-xs font-normal">({course.reviews})</span>
              </div>
              <div className="font-bold text-xl mb-4">{course.price} €</div>
              <button 
                onClick={() => addToCart(course.id)}
                className="w-full bg-udemy-purple text-white py-2 font-bold hover:bg-purple-700 transition"
              >
                Ajouter au panier
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
