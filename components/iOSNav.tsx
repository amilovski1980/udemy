"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, BookOpen, ShoppingCart, User } from 'lucide-react';
import { useCartStore } from '@/lib/store/cart-store';

const NAV_WIDTH = 'max-w-md sm:max-w-2xl lg:max-w-4xl';

const useCartCount = () => {
  const items = useCartStore((s) => s.items);
  const [mounted, setMounted] = useState(false);

  // Le panier vient du localStorage : on attend l'hydratation pour éviter un mismatch SSR
  useEffect(() => setMounted(true), []);

  return mounted ? items.length : 0;
};

export const TabBar = () => {
  const cartCount = useCartCount();
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-6 pt-2 pointer-events-none">
      <div className={`${NAV_WIDTH} mx-auto pointer-events-auto glass rounded-[30px] px-5 py-2.5 flex justify-between items-center shadow-[0_18px_40px_rgba(16,23,58,0.18)]`}>
        <TabItem href="/" icon={<Home size={22} />} label="Accueil" active={pathname === '/'} />
        <TabItem href="/courses" icon={<BookOpen size={22} />} label="Cours" active={pathname.startsWith('/courses')} />
        <TabItem href="/cart" icon={<ShoppingCart size={22} />} label="Panier" badge={cartCount} active={pathname === '/cart'} />
        <TabItem href="/dashboard" icon={<User size={22} />} label="Profil" active={pathname.startsWith('/dashboard')} />
      </div>
    </div>
  );
};

const TabItem = ({
  href,
  icon,
  label,
  active = false,
  badge = 0,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  badge?: number;
}) => (
  <Link
    href={href}
    aria-label={badge > 0 ? `${label}, ${badge} article${badge > 1 ? 's' : ''}` : label}
    className="flex flex-col items-center justify-center transition-all duration-300 active:scale-75"
  >
    <div
      className={`relative p-2 rounded-2xl transition-all duration-300 ${
        active
          ? 'text-white bg-gradient-to-br from-[#2F5BFF] to-[#7A4DFF] shadow-lg shadow-[#2F5BFF]/35'
          : 'text-[#6C7495]'
      }`}
    >
      {icon}
      {badge > 0 && (
        <span
          key={badge}
          className={`absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center text-[10px] font-black leading-none border-2 ${
            active
              ? 'bg-white text-[#2F5BFF] border-[#2F5BFF]'
              : 'bg-[#FF3B30] text-white border-white'
          } badge-pop`}
        >
          {badge > 9 ? '9+' : badge}
        </span>
      )}
    </div>
    <span className={`text-[10px] font-semibold mt-0.5 ${active ? 'text-[#2F5BFF]' : 'text-[#6C7495]'}`}>
      {label}
    </span>
  </Link>
);

