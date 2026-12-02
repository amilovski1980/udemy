"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Plus, BookOpen, Eye, EyeOff, Trash2, Pencil, Layers } from 'lucide-react';
import { useStudioStore, useAllCourses, slugify } from '@/lib/store/studio-store';
import { LEVEL_LABELS, formatDuration, allLessons } from '@/data/courses';

export default function StudioPage() {
  const router = useRouter();
  const { courses, createCourse, deleteCourse, updateCourse } = useStudioStore();
  const all = useAllCourses();
  const [mounted, setMounted] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');

  useEffect(() => setMounted(true), []);

  const mine = all.filter((c) => courses.some((s) => s.id === c.id));

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const value = title.trim();
    if (!value) return;
    const id = createCourse({ title: value, slug: slugify(value) });
    setTitle('');
    setShowForm(false);
    router.push(`/studio/${id}`);
  };

  if (!mounted) {
    return <div className="pt-12 text-center text-[#8E8E93] text-sm">Chargement…</div>;
  }

  return (
    <div className="animate-in fade-in duration-500">
      <header className="mb-6 flex items-start justify-between gap-3">
        <div>
          <h1 className="text-3xl font-black text-black tracking-tight mb-1">Studio</h1>
          <p className="text-[#8E8E93] text-sm font-medium">
            {mine.length} cours créé{mine.length > 1 ? 's' : ''}
          </p>
        </div>
        <button
          onClick={() => setShowForm((v) => !v)}
          className="shrink-0 bg-[#007AFF] text-white px-4 py-2.5 rounded-2xl font-bold text-xs flex items-center gap-1.5 active:scale-95 transition shadow-lg shadow-[#007AFF]/25"
        >
          <Plus size={16} /> Cours
        </button>
      </header>

      {showForm && (
        <form onSubmit={handleCreate} className="ios-card p-4 mb-5">
          <label className="block text-[11px] font-semibold text-[#8E8E93] mb-1">Titre du cours</label>
          <input
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ex : Maîtriser Figma de A à Z"
            className="w-full bg-[#F2F2F7] rounded-xl px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#007AFF]/40 mb-3"
          />
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={!title.trim()}
              className="flex-1 bg-[#007AFF] text-white py-2.5 rounded-xl font-bold text-xs active:scale-95 transition disabled:opacity-50"
            >
              Créer le cours
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 bg-[#F2F2F7] text-[#8E8E93] py-2.5 rounded-xl font-bold text-xs active:scale-95 transition"
            >
              Annuler
            </button>
          </div>
        </form>
      )}

      {mine.length === 0 ? (
        <div className="ios-card p-8 text-center">
          <Layers size={36} className="mx-auto text-[#C7C7CC] mb-3" />
          <p className="font-bold text-black mb-1">Aucun cours créé</p>
          <p className="text-sm text-[#8E8E93] mb-5">
            Créez votre premier cours, ajoutez des chapitres et des leçons vidéo.
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center gap-2 bg-[#007AFF] text-white px-5 py-3 rounded-2xl font-bold text-sm active:scale-95 transition"
          >
            <Plus size={16} /> Créer un cours
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {mine.map((course) => {
            const lessons = allLessons(course);
            const duration = lessons.reduce((t, l) => t + l.duration, 0);
            return (
              <div key={course.id} className="ios-card p-3">
                <div className="flex gap-3 items-center">
                  <img src={course.image} alt={course.title} className="w-16 h-16 object-cover rounded-2xl shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-[13px] text-black leading-tight truncate">{course.title}</p>
                    <p className="text-[10px] text-[#8E8E93]">
                      {LEVEL_LABELS[course.level]} · {course.chapters.length} chapitre
                      {course.chapters.length > 1 ? 's' : ''} · {lessons.length} leçon{lessons.length > 1 ? 's' : ''}
                      {duration > 0 ? ` · ${formatDuration(duration)}` : ''}
                    </p>
                    <span
                      className={`inline-flex items-center gap-1 mt-1.5 px-2 py-0.5 rounded-full text-[9px] font-bold ${
                        course.isPublished ? 'bg-green-600/10 text-green-700' : 'bg-[#8E8E93]/10 text-[#8E8E93]'
                      }`}
                    >
                      {course.isPublished ? <Eye size={9} /> : <EyeOff size={9} />}
                      {course.isPublished ? 'Publié' : 'Brouillon'}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2 mt-3">
                  <Link
                    href={`/studio/${course.id}`}
                    className="flex-1 bg-[#007AFF]/10 text-[#007AFF] py-2 rounded-xl font-bold text-[11px] flex items-center justify-center gap-1 active:scale-95 transition"
                  >
                    <Pencil size={12} /> Éditer
                  </Link>
                  <button
                    onClick={() => updateCourse(course.id, { isPublished: !course.isPublished })}
                    className="flex-1 bg-[#F2F2F7] text-black py-2 rounded-xl font-bold text-[11px] flex items-center justify-center gap-1 active:scale-95 transition"
                  >
                    {course.isPublished ? <EyeOff size={12} /> : <Eye size={12} />}
                    {course.isPublished ? 'Dépublier' : 'Publier'}
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`Supprimer « ${course.title} » ?`)) deleteCourse(course.id);
                    }}
                    aria-label="Supprimer le cours"
                    className="px-3 bg-red-50 text-red-600 rounded-xl active:scale-95 transition"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="ios-card p-4 mt-6 flex items-center gap-3">
        <BookOpen size={18} className="text-[#007AFF] shrink-0" />
        <p className="text-[11px] text-[#8E8E93] leading-relaxed">
          Les cours publiés apparaissent dans le{' '}
          <Link href="/courses" className="text-[#007AFF] font-bold">
            catalogue
          </Link>
          . Les données du studio sont stockées localement ; en production elles passent par Supabase.
        </p>
      </div>
    </div>
  );
}
