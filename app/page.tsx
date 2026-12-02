import React from 'react';
import Link from 'next/link';
import { Star, Clock, ChevronRight, Search, Sparkles, PlayCircle } from 'lucide-react';
import { courses, allLessons, formatDuration, LEVEL_LABELS } from '@/data/courses';

export default function HomePage() {
  const published = courses.filter((c) => c.isPublished);
  const [featured, ...rest] = published;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="mb-6 pt-2">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#2F5BFF] bg-white/60 border border-white/70 px-3 py-1 rounded-full mb-3">
          <Sparkles size={11} /> Roadrunner Solution
        </span>
        <h1 className="text-[34px] font-black text-[#10173A] tracking-tight mb-2 leading-[1.05]">
          Apprendre <br />
          <span className="rr-gradient-text">sans limites.</span>
        </h1>
        <p className="text-[#6C7495] font-medium text-sm">
          {published.length} formations Roadrunner, à votre rythme.
        </p>
      </header>

      <Link
        href="/courses"
        className="flex items-center gap-3 glass rounded-2xl px-4 py-3.5 mb-6 active:scale-[0.98] transition"
      >
        <Search size={18} className="text-[#6C7495]" />
        <span className="text-sm text-[#AEB6D2]">Rechercher un cours…</span>
      </Link>

      {featured && (
        <>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-black text-[#10173A] flex items-center gap-1.5">
              <Sparkles size={15} className="text-[#FF7A18]" /> À la une
            </h2>
            <Link href="/courses" className="text-[#2F5BFF] text-xs font-bold active:opacity-60">
              Voir tout
            </Link>
          </div>

          <div className="ios-card mb-7 group">
            <Link href={`/courses/${featured.slug}`} className="block">
              <div className="relative h-48 w-full overflow-hidden">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#10173A]/70 via-[#10173A]/10 to-transparent" />
                <div className="absolute top-3 left-3 glass rounded-full px-2.5 py-1 text-[10px] font-bold text-[#10173A]">
                  {featured.category}
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2 text-white/90 text-[11px] font-semibold">
                  <span className="flex items-center gap-1">
                    <Star size={12} fill="currentColor" className="text-[#FFB703]" />
                    {featured.rating}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-white/50" />
                  <span className="flex items-center gap-1">
                    <Clock size={12} />
                    {formatDuration(allLessons(featured).reduce((t, l) => t + l.duration, 0))}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-white/50" />
                  <span className="flex items-center gap-1">
                    <PlayCircle size={12} /> {LEVEL_LABELS[featured.level]}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-xl font-black text-[#10173A] mb-1 leading-tight">{featured.title}</h3>
                <p className="text-xs text-[#6C7495] mb-4">{featured.instructor}</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-black text-[#10173A]">{featured.price} €</span>
                  <span className="liquid-button rr-cta text-white px-5 py-2.5 rounded-full font-bold flex items-center gap-1.5 text-xs">
                    Voir le cours <ChevronRight size={15} />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </>
      )}

      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-black text-[#10173A]">Tous les cours</h2>
        <Link href="/courses" className="text-[#2F5BFF] text-xs font-bold active:opacity-60">
          Catalogue
        </Link>
      </div>

      <div className="space-y-3 mb-8">
        {rest.map((course) => (
          <Link
            key={course.id}
            href={`/courses/${course.slug}`}
            className="ios-card p-3 flex gap-3 items-center active:scale-[0.98] transition"
          >
            <img src={course.image} alt={course.title} className="w-16 h-16 object-cover rounded-2xl shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="font-bold text-[13px] text-[#10173A] leading-tight truncate">{course.title}</p>
              <p className="text-[10px] text-[#6C7495]">{course.instructor}</p>
              <div className="flex items-center gap-1 text-[#FFB703] text-[10px] font-bold mt-1">
                <Star size={9} fill="currentColor" /> {course.rating}
                <span className="text-[#6C7495] font-normal">({course.reviews})</span>
              </div>
            </div>
            <span className="font-black text-sm text-[#10173A] shrink-0">{course.price} €</span>
          </Link>
        ))}
      </div>

      <div className="relative overflow-hidden ios-card p-8 text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-[#2F5BFF] via-[#4A6BFF] to-[#7A4DFF]" />
        <div className="relative z-10">
          <h3 className="text-2xl font-black mb-2">Devenez formateur</h3>
          <p className="text-white/85 mb-6 text-sm leading-relaxed">
            Créez vos cours, ajoutez vos vidéos et publiez-les dans le catalogue depuis le Studio.
          </p>
          <Link
            href="/studio"
            className="liquid-button inline-block bg-white text-[#2F5BFF] px-6 py-3 rounded-full font-bold text-sm shadow-lg"
          >
            Ouvrir le Studio
          </Link>
        </div>
        <div className="absolute -right-12 -bottom-12 w-44 h-44 bg-[#FF7A18]/40 rounded-full blur-3xl" />
        <div className="absolute -left-8 -top-10 w-32 h-32 bg-[#BFD7FF]/40 rounded-full blur-2xl" />
      </div>
    </div>
  );
}
