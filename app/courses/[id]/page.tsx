import { courses, getCourse, allLessons, formatDuration, LEVEL_LABELS } from '@/data/courses';
import { notFound } from 'next/navigation';
import { Star, CheckCircle, Clock, PlayCircle, Lock, Users, Globe } from 'lucide-react';
import AddToCartButton from '@/components/AddToCartButton';
import CourseCurriculum from '@/components/CourseCurriculum';

export function generateStaticParams() {
  return courses.map((c) => ({ id: c.slug }));
}

export default async function CourseDetailPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const course = getCourse(params.id);

  if (!course || !course.isPublished) notFound();

  const lessons = allLessons(course);
  const totalDuration = lessons.reduce((t, l) => t + l.duration, 0);
  const freePreview = lessons.find((l) => l.isFreePreview);

  return (
    <div className="animate-in fade-in duration-500">
      <div className="relative -mx-4 -mt-24 mb-6 h-64 overflow-hidden">
        <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#10173A] via-[#10173A]/45 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="glass rounded-full px-2.5 py-1 text-[10px] font-bold text-[#10173A]">
              {course.category}
            </span>
            <span className="bg-gradient-to-br from-[#FF7A18] to-[#FFB703] px-2.5 py-1 rounded-full text-[10px] font-bold text-white shadow-md shadow-[#FF7A18]/30">
              {LEVEL_LABELS[course.level]}
            </span>
          </div>
          <h1 className="text-2xl font-black text-white leading-tight mb-2">{course.title}</h1>
          <p className="text-white/80 text-xs font-medium">Par {course.instructor}</p>
        </div>
      </div>

      <div className="flex items-center gap-4 mb-6 text-sm flex-wrap">
        <div className="flex items-center gap-1 text-[#FFB703] font-bold">
          {course.rating} <Star size={14} fill="currentColor" />
          <span className="text-[#6C7495] font-normal text-xs">({course.reviews})</span>
        </div>
        <span className="flex items-center gap-1 text-[#6C7495] text-xs">
          <Users size={13} /> {(course.reviews * 3).toLocaleString('fr-FR')} étudiants
        </span>
        <span className="flex items-center gap-1 text-[#6C7495] text-xs">
          <Clock size={13} /> {formatDuration(totalDuration)}
        </span>
      </div>

      <div className="ios-card p-5 mb-6">
        <div className="text-3xl font-black text-[#10173A] mb-4">{course.price} €</div>
        <AddToCartButton courseId={course.id} courseSlug={course.slug} />
        {freePreview && (
          <a
            href={`/learn/${course.slug}`}
            className="w-full glass-soft text-[#2F5BFF] py-3 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 active:scale-95 transition"
          >
            <PlayCircle size={18} /> Aperçu gratuit
          </a>
        )}
        <p className="text-center text-[10px] text-[#6C7495] mt-3">30 jours de garantie · Accès à vie</p>
      </div>

      <section className="mb-6">
        <h2 className="text-xl font-black text-[#10173A] mb-3">À propos du cours</h2>
        <p className="text-sm text-[#3A4166] leading-relaxed">{course.description}</p>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-black text-[#10173A] mb-3">Ce que vous allez apprendre</h2>
        <div className="grid grid-cols-1 gap-2">
          {[
            `Maîtriser les fondamentaux de ${course.category}`,
            'Construire un projet complet de A à Z',
            'Appliquer les bonnes pratiques de production',
            'Gagner en autonomie sur des cas réels',
          ].map((item) => (
            <div key={item} className="flex items-start gap-2 text-sm text-[#3A4166]">
              <CheckCircle size={16} className="text-[#2F5BFF] mt-0.5 shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-black text-[#10173A] mb-1">Programme</h2>
        <p className="text-xs text-[#6C7495] mb-3">
          {course.chapters.length} chapitres · {lessons.length} leçons · {formatDuration(totalDuration)}
        </p>
        <CourseCurriculum chapters={course.chapters} courseSlug={course.slug} />
      </section>

      <section className="ios-card p-5 mb-6">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#2F5BFF] to-[#7A4DFF] flex items-center justify-center text-white font-black text-lg shadow-lg shadow-[#2F5BFF]/30">
            {course.instructor.charAt(0)}
          </div>
          <div>
            <p className="font-bold text-[#10173A] text-sm">{course.instructor}</p>
            <p className="text-xs text-[#6C7495]">Formateur · {course.category}</p>
          </div>
        </div>
        <div className="flex items-center gap-4 text-xs text-[#6C7495] flex-wrap">
          <span className="flex items-center gap-1">
            <Star size={12} className="text-[#FFB703]" /> {course.rating} de moyenne
          </span>
          <span className="flex items-center gap-1">
            <Globe size={12} /> Français
          </span>
          <span className="flex items-center gap-1">
            <Lock size={12} /> Paiement sécurisé
          </span>
        </div>
      </section>
    </div>
  );
}
