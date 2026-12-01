import React from 'react';
import Link from 'next/link';
import { Star, Clock, TrendingUp, ChevronRight } from 'lucide-react';

const FeaturedCourse = ({ title, category, rating, price, image }: any) => (
  <div className="ios-card overflow-hidden mb-6 group cursor-pointer">
    <div className="relative h-48 w-full overflow-hidden">
      <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
      <div className="absolute top-3 right-3 bg-white/80 backdrop-blur-md px-2 py-1 rounded-full text-[10px] font-bold text-[#007AFF]">
        {category}
      </div>
    </div>
    <div className="p-5">
      <h3 className="text-xl font-bold text-black mb-2 leading-tight">{title}</h3>
      <div className="flex items-center gap-3 text-[#8E8E93] text-sm mb-4">
        <div className="flex items-center gap-1 text-yellow-500">
          <Star size={14} fill="currentColor" />
          <span className="font-bold text-black">{rating}</span>
        </div>
        <div className="flex items-center gap-1">
          <Clock size={14} />
          <span>12h 30m</span>
        </div>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-2xl font-black text-black">{price}€</span>
        <Link href="/courses" className="liquid-button bg-[#007AFF] text-white px-6 py-2 rounded-full font-bold shadow-lg shadow-[#007AFF]/30 active:scale-90 transition-all flex items-center gap-2 text-sm">
          S'inscrire <ChevronRight size={16} />
        </Link>
      </div>
    </div>
  </div>
);

export default function HomePage() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="mb-8">
        <h1 className="text-4xl font-black text-black tracking-tight mb-2 leading-tight">
          Apprendre <br />
          <span className="text-[#007AFF]">sans limites.</span>
        </h1>
        <p className="text-[#8E8E93] font-medium text-lg">
          Découvrez les meilleures formations Roadrunner.
        </p>
      </header>

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-black">Populaire</h2>
        <Link href="/courses" className="text-[#007AFF] text-sm font-semibold active:opacity-60">Voir tout</Link>
      </div>

      <FeaturedCourse 
        title="Maîtriser Next.js 15 & TypeScript" 
        category="Développement" 
        rating="4.9" 
        price="49" 
        image="https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80" 
      />
      <FeaturedCourse 
        title="UI/UX Design : Le Guide iOS" 
        category="Design" 
        rating="4.8" 
        price="39" 
        image="https://images.unsplash.com/photo-1586717791821-3f43d7876979?w=800&q=80" 
      />
      
      <div className="mt-10 p-8 bg-gradient-to-br from-[#007AFF] to-blue-600 rounded-[32px] text-white relative overflow-hidden shadow-xl">
        <div className="relative z-10">
          <h3 className="text-2xl font-bold mb-2">Devenez Pro</h3>
          <p className="text-white/80 mb-6 text-sm leading-relaxed">Accès illimité à tous les cours Roadrunner et certifications reconnues.</p>
          <button className="bg-white text-[#007AFF] px-6 py-3 rounded-full font-bold text-sm active:scale-95 transition-all shadow-lg">
            Essayer Gratuitement
          </button>
        </div>
        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/20 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
}
