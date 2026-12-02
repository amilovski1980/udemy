"use client";
import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { courses, categories, levels, LEVEL_LABELS, CourseLevel } from '@/data/courses';
import CourseCard from '@/components/CourseCard';

export default function CoursesPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string | null>(null);
  const [level, setLevel] = useState<CourseLevel | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return courses.filter((c) => {
      if (!c.isPublished) return false;
      if (category && c.category !== category) return false;
      if (level && c.level !== level) return false;
      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.instructor.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
      );
    });
  }, [query, category, level]);

  const hasFilters = Boolean(category || level);

  return (
    <div className="animate-in fade-in duration-500">
      <header className="mb-5 pt-2">
        <h1 className="text-3xl font-black text-[#10173A] tracking-tight mb-1">Catalogue</h1>
        <p className="text-[#6C7495] text-sm font-medium">
          {filtered.length} cours disponible{filtered.length > 1 ? 's' : ''}
        </p>
      </header>

      <div className="relative mb-4">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6C7495]" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Rechercher un cours, un formateur…"
          className="w-full glass rounded-2xl pl-11 pr-10 py-3.5 text-sm text-[#10173A] placeholder:text-[#AEB6D2] outline-none focus:ring-2 focus:ring-[#2F5BFF]/40 transition"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#6C7495] active:scale-90"
            aria-label="Effacer la recherche"
          >
            <X size={16} />
          </button>
        )}
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 mb-2 -mx-4 px-4">
        <FilterChip active={category === null} onClick={() => setCategory(null)}>
          Toutes catégories
        </FilterChip>
        {categories.map((c) => (
          <FilterChip key={c} active={category === c} onClick={() => setCategory(category === c ? null : c)}>
            {c}
          </FilterChip>
        ))}
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 mb-4 -mx-4 px-4">
        <FilterChip active={level === null} onClick={() => setLevel(null)}>
          <SlidersHorizontal size={12} /> Tous niveaux
        </FilterChip>
        {levels.map((l) => (
          <FilterChip key={l} active={level === l} onClick={() => setLevel(level === l ? null : l)}>
            {LEVEL_LABELS[l]}
          </FilterChip>
        ))}
      </div>

      {hasFilters && (
        <button
          onClick={() => {
            setCategory(null);
            setLevel(null);
          }}
          className="text-[#2F5BFF] text-xs font-bold mb-4 active:opacity-60"
        >
          Réinitialiser les filtres
        </button>
      )}

      {filtered.length === 0 ? (
        <div className="ios-card p-8 text-center mt-4">
          <p className="font-bold text-[#10173A] mb-1">Aucun cours trouvé</p>
          <p className="text-sm text-[#6C7495]">Essayez un autre mot-clé ou retirez les filtres.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filtered.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}

const FilterChip = ({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) => (
  <button
    onClick={onClick}
    className={`shrink-0 flex items-center gap-1 px-4 py-2 rounded-full text-xs font-bold transition active:scale-95 ${
      active
        ? 'text-white bg-gradient-to-br from-[#2F5BFF] to-[#7A4DFF] shadow-md shadow-[#2F5BFF]/30'
        : 'glass-soft text-[#6C7495]'
    }`}
  >
    {children}
  </button>
);
