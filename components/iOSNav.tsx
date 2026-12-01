import React from 'react';
import Link from 'next/link';
import { Home, BookOpen, ShoppingCart, User, Search } from 'lucide-react';

const TabBar = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-6 pt-2">
      <div className="max-w-md mx-auto glass-effect rounded-full px-6 py-3 flex justify-between items-center shadow-2xl border border-white/50">
        <TabItem href="/" icon={<Home size={24} />} label="Accueil" active />
        <TabItem href="/courses" icon={<BookOpen size={24} />} label="Cours" />
        <TabItem href="/cart" icon={<ShoppingCart size={24} />} label="Panier" />
        <TabItem href="/dashboard" icon={<User size={24} />} label="Profil" />
      </div>
    </div>
  );
};

const TabItem = ({ href, icon, label, active = false }: { href: string, icon: React.ReactNode, label: string, active?: boolean }) => (
  <Link href={href} className="flex flex-col items-center justify-center transition-all duration-300 active:scale-75">
    <div className={`p-2 rounded-2xl transition-all duration-300 ${active ? 'text-ios-accent bg-ios-accent/10' : 'text-ios-text-secondary'}`}>
      {icon}
    </div>
    <span className={`text-[10px] font-medium mt-1 ${active ? 'text-ios-accent' : 'text-ios-text-secondary'}`}>
      {label}
    </span>
  </Link>
);

const TopNav = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-4">
      <div className="max-w-md mx-auto flex justify-between items-center glass-effect rounded-3xl px-5 py-3 shadow-lg border border-white/50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-ios-accent rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-inner">
            R
          </div>
          <span className="font-bold text-lg tracking-tight text-ios-text">Roadrunner Solution</span>
        </div>
        <div className="p-2 text-ios-text-secondary">
          <Search size={20} />
        </div>
      </div>
    </nav>
  );
};

export default { TabBar, TopNav };
