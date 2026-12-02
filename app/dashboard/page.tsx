"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { BookOpen, Award, User, ArrowRight, PlayCircle } from 'lucide-react';
import { courses } from '@/data/courses';
import { useEnrollmentStore } from '@/lib/store/enrollment-store';
import { useCartStore } from '@/lib/store/cart-store';

export default function DashboardPage() {
  const { enrollments, courseProgress } = useEnrollmentStore();
  const { items } = useCartStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const enrolledCourses = enrollments
    .map((e) => ({ enrollment: e, course: courses.find((c) => c.id === e.courseId) }))
    .filter((entry) => Boolean(entry.course));

  const completed = mounted
    ? enrolledCourses.filter((e) => e.course && courseProgress(e.course.id) >= 100).length
    : 0;

  if (!mounted) {
    return <div className="pt-12 text-center text-[#6C7495] text-sm">Chargement…</div>;
  }

  return (
    <div className="animate-in fade-in duration-500">
      <header className="mb-5 pt-2">
        <h1 className="text-3xl font-black text-[#10173A] tracking-tight mb-1">Mon apprentissage</h1>
        <p className="text-[#6C7495] text-sm font-medium">
          {enrolledCourses.length} cours · {completed} terminé{completed > 1 ? 's' : ''}
        </p>
      </header>

      <div className="ios-card p-4 mb-6 flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#2F5BFF] to-[#7A4DFF] flex items-center justify-center text-white shadow-lg shadow-[#2F5BFF]/30">
          <User size={22} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-[#10173A] text-sm">Étudiant Roadrunner</p>
          <p className="text-[11px] text-[#6C7495]">Session locale (non connecté)</p>
        </div>
        <Link
          href="/studio"
          className="text-[11px] font-bold text-[#2F5BFF] bg-[#2F5BFF]/10 px-3 py-1.5 rounded-full active:scale-95"
        >
          Studio
        </Link>
      </div>

      {enrolledCourses.length === 0 ? (
        <div className="ios-card p-8 text-center">
          <BookOpen size={36} className="mx-auto text-[#C3CBE6] mb-3" />
          <p className="font-bold text-[#10173A] mb-1">Aucun cours pour l'instant</p>
          <p className="text-sm text-[#6C7495] mb-5">
            {items.length > 0
              ? 'Votre panier vous attend, finalisez votre commande.'
              : 'Parcourez le catalogue pour commencer.'}
          </p>
          <Link
            href={items.length > 0 ? '/cart' : '/courses'}
            className="liquid-button inline-flex items-center gap-2 rr-cta text-white px-5 py-3 rounded-2xl font-bold text-sm"
          >
            {items.length > 0 ? 'Voir mon panier' : 'Voir les cours'} <ArrowRight size={16} />
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {enrolledCourses.map(({ course }) => {
            if (!course) return null;
            const progress = courseProgress(course.id);
            return (
              <div key={course.id} className="ios-card p-3 flex gap-3 items-center">
                <img src={course.image} className="w-20 h-20 object-cover rounded-2xl shrink-0" alt={course.title} />
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-[13px] text-[#10173A] leading-tight truncate">{course.title}</p>
                  <p className="text-[10px] text-[#6C7495] mb-2">{course.instructor}</p>
                  <div className="w-full bg-[#DDE4F8] h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-[#2F5BFF] to-[#7A4DFF] h-full rounded-full transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-[#6C7495] mt-1 flex items-center gap-1">
                    {progress >= 100 ? <Award size={10} className="text-[#FF7A18]" /> : <PlayCircle size={10} />}
                    {progress}% terminé
                  </p>
                </div>
                <Link
                  href={`/learn/${course.slug}`}
                  className="shrink-0 rr-cta text-white px-3 py-2 rounded-xl font-bold text-[11px] active:scale-95 transition"
                >
                  Continuer
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
