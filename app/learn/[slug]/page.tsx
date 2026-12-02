import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Lock } from 'lucide-react';
import { courses, getCourse, allLessons } from '@/data/courses';
import { getCourseAccess, redactVideo } from '@/lib/access';
import CoursePlayer from '@/components/CoursePlayer';

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export default async function LearnPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const course = getCourse(params.slug);

  if (!course) notFound();

  // Décision d'accès prise côté serveur, avant tout envoi de vidéo au client.
  const access = await getCourseAccess(course.id);

  const lessons = allLessons(course);
  const hasFreePreview = lessons.some((l) => l.isFreePreview);

  if (!access.hasAccess && !hasFreePreview) {
    return (
      <div className="animate-in fade-in duration-500 pt-8">
        <div className="ios-card p-8 text-center">
          <Lock size={40} className="mx-auto text-[#C7C7CC] mb-4" />
          <h1 className="text-xl font-bold text-black mb-2">Accès verrouillé</h1>
          <p className="text-sm text-[#8E8E93] mb-6">
            Achetez ce cours pour débloquer ses vidéos.
          </p>
          <Link
            href={`/courses/${course.slug}`}
            className="inline-flex items-center gap-2 bg-[#007AFF] text-white px-6 py-3 rounded-2xl font-bold text-sm active:scale-95 transition"
          >
            Voir le cours
          </Link>
        </div>
      </div>
    );
  }

  // Le serveur retire les URLs des vidéos payantes non autorisées.
  const safeChapters = course.chapters
    .slice()
    .sort((a, b) => a.position - b.position)
    .map((chapter) => ({
      ...chapter,
      lessons: chapter.lessons
        .slice()
        .sort((a, b) => a.position - b.position)
        .map((lesson) => redactVideo(lesson, access.hasAccess)),
    }));

  return (
    <div className="-mx-4 -mt-24">
      <CoursePlayer
        courseId={course.id}
        courseTitle={course.title}
        courseSlug={course.slug}
        chapters={safeChapters}
        hasAccess={access.hasAccess}
      />
      <div className="px-6 pt-4">
        <Link
          href={`/courses/${course.slug}`}
          className="inline-flex items-center gap-2 text-[#007AFF] text-sm font-semibold active:opacity-60"
        >
          <ArrowLeft size={16} /> Retour au cours
        </Link>
      </div>
    </div>
  );
}
