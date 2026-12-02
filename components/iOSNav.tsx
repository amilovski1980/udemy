import React from 'react';
import Link from 'next/link';
import { Home, BookOpen, ShoppingCart, User } from 'lucide-react';

export const TabBar = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-6 pt-2 pointer-events-none">
      <div className="max-w-md mx-auto pointer-events-auto glass rounded-[30px] px-5 py-2.5 flex justify-between items-center shadow-[0_18px_40px_rgba(16,23,58,0.18)]">
        <TabItem href="/" icon={<Home size={22} />} label="Accueil" active />
        <TabItem href="/courses" icon={<BookOpen size={22} />} label="Cours" />
        <TabItem href="/cart" icon={<ShoppingCart size={22} />} label="Panier" />
        <TabItem href="/dashboard" icon={<User size={22} />} label="Profil" />
      </div>
    </div>
  );
};

const TabItem = ({ href, icon, label, active = false }: { href: string, icon: React.ReactNode, label: string, active?: boolean }) => (
  <Link href={href} className="flex flex-col items-center justify-center transition-all duration-300 active:scale-75">
    <div
      className={`p-2 rounded-2xl transition-all duration-300 ${
        active
          ? 'text-white bg-gradient-to-br from-[#2F5BFF] to-[#7A4DFF] shadow-lg shadow-[#2F5BFF]/35'
          : 'text-[#6C7495]'
      }`}
    >
      {icon}
    </div>
    <span className={`text-[10px] font-semibold mt-0.5 ${active ? 'text-[#2F5BFF]' : 'text-[#6C7495]'}`}>
      {label}
    </span>
  </Link>
);

export const TopNav = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-3">
      <div className="max-w-md mx-auto flex justify-between items-center glass rounded-[24px] px-4 py-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#2F5BFF] via-[#4A6BFF] to-[#7A4DFF] flex items-center justify-center text-white font-black text-lg shadow-lg shadow-[#2F5BFF]/35 overflow-hidden">
            <img src="/mark.svg" alt="" className="w-6 h-6" />
          </div>
          <span className="font-black text-[15px] tracking-tight text-[#10173A] truncate">
            Roadrunner
          </span>
        </div>
        <Link
          href="/login"
          aria-label="Mon compte"
          className="p-2 rounded-xl text-[#6C7495] bg-white/50 border border-white/60 active:scale-90 transition-transform"
        >
          <User size={18} />
        </Link>
      </div>
    </nav>
  );
};
