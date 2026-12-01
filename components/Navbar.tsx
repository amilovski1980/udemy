import React from 'react';
import Link from 'next/link';
import { ShoppingCart, Search, User, Menu } from 'lucide-react';
import { useCartStore } from '@/lib/store/cart-store';

export default function Navbar() {
  const { items } = useCartStore();

  return (
    <nav className="flex items-center justify-between px-6 py-3 border-b sticky top-0 bg-white z-50">
      <Link href="/" className="text-2xl font-bold text-udemy-purple">UdemyClone</Link>
      
      <div className="hidden md:flex flex-1 mx-8 relative">
        <input 
          type="text" 
          placeholder="Rechercher tout ce que vous voulez apprendre..." 
          className="w-full border rounded-full py-2 px-10 bg-gray-100 focus:outline-none focus:ring-2 focus:ring-udemy-purple" 
        />
        <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
      </div>

      <div className="flex items-center gap-6">
        <Link href="/courses" className="hidden lg:block hover:text-udemy-purple transition">Cours</Link>
        <Link href="/cart" className="relative cursor-pointer group">
          <ShoppingCart size={24} className="group-hover:text-udemy-purple transition" />
          {items.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-udemy-purple text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {items.length}
            </span>
          )}
        </Link>
        <Link href="/login">
          <User size={24} className="cursor-pointer hover:text-udemy-purple transition" />
        </Link>
        <Menu size={24} className="md:hidden cursor-pointer" />
      </div>
    </nav>
  );
}
