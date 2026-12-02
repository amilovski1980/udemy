"use client";
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Course, Chapter, Lesson, CourseLevel, courses as seedCourses } from '@/data/courses';

// Studio formateur : les cours créés en local sont fusionnés avec le catalogue
// de démo. En production, chaque mutation passe par Supabase (RLS : instructor_id).

export interface StudioLesson {
  id: string;
  title: string;
  videoUrl: string;
  duration: number;
  isFreePreview: boolean;
}

export interface StudioChapter {
  id: string;
  title: string;
  lessons: StudioLesson[];
}

export interface StudioCourse {
  id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  thumbnailUrl: string;
  category: string;
  level: CourseLevel;
  isPublished: boolean;
  chapters: StudioChapter[];
}

interface StudioState {
  courses: StudioCourse[];
  createCourse: (input: Partial<StudioCourse>) => string;
  updateCourse: (id: string, patch: Partial<StudioCourse>) => void;
  deleteCourse: (id: string) => void;
  addChapter: (courseId: string, title: string) => void;
  renameChapter: (courseId: string, chapterId: string, title: string) => void;
  deleteChapter: (courseId: string, chapterId: string) => void;
  moveChapter: (courseId: string, chapterId: string, direction: -1 | 1) => void;
  addLesson: (courseId: string, chapterId: string, input: Partial<StudioLesson>) => void;
  deleteLesson: (courseId: string, chapterId: string, lessonId: string) => void;
  moveLesson: (courseId: string, chapterId: string, lessonId: string, direction: -1 | 1) => void;
}

const uid = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `id-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export const slugify = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'cours-sans-titre';

const move = <T,>(items: T[], index: number, direction: -1 | 1): T[] => {
  const target = index + direction;
  if (index < 0 || target < 0 || target >= items.length) return items;
  const copy = [...items];
  [copy[index], copy[target]] = [copy[target], copy[index]];
  return copy;
};

export const useStudioStore = create<StudioState>()(
  persist(
    (set, get) => ({
      courses: [],

      createCourse: (input) => {
        const id = uid();
        const title = input.title?.trim() || 'Nouveau cours';
        const course: StudioCourse = {
          id,
          title,
          slug: input.slug?.trim() || `${slugify(title)}-${id.slice(0, 4)}`,
          description: input.description ?? '',
          price: input.price ?? 0,
          thumbnailUrl:
            input.thumbnailUrl ??
            'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80',
          category: input.category ?? 'Développement',
          level: input.level ?? 'BEGINNER',
          isPublished: input.isPublished ?? false,
          chapters: [],
        };
        set((state) => ({ courses: [course, ...state.courses] }));
        return id;
      },

      updateCourse: (id, patch) =>
        set((state) => ({
          courses: state.courses.map((c) => (c.id === id ? { ...c, ...patch } : c)),
        })),

      deleteCourse: (id) =>
        set((state) => ({ courses: state.courses.filter((c) => c.id !== id) })),

      addChapter: (courseId, title) =>
        set((state) => ({
          courses: state.courses.map((c) =>
            c.id === courseId
              ? { ...c, chapters: [...c.chapters, { id: uid(), title: title.trim() || 'Nouveau chapitre', lessons: [] }] }
              : c
          ),
        })),

      renameChapter: (courseId, chapterId, title) =>
        set((state) => ({
          courses: state.courses.map((c) =>
            c.id === courseId
              ? { ...c, chapters: c.chapters.map((ch) => (ch.id === chapterId ? { ...ch, title } : ch)) }
              : c
          ),
        })),

      deleteChapter: (courseId, chapterId) =>
        set((state) => ({
          courses: state.courses.map((c) =>
            c.id === courseId ? { ...c, chapters: c.chapters.filter((ch) => ch.id !== chapterId) } : c
          ),
        })),

      moveChapter: (courseId, chapterId, direction) =>
        set((state) => ({
          courses: state.courses.map((c) => {
            if (c.id !== courseId) return c;
            const index = c.chapters.findIndex((ch) => ch.id === chapterId);
            return { ...c, chapters: move(c.chapters, index, direction) };
          }),
        })),

      addLesson: (courseId, chapterId, input) =>
        set((state) => ({
          courses: state.courses.map((c) =>
            c.id === courseId
              ? {
                  ...c,
                  chapters: c.chapters.map((ch) =>
                    ch.id === chapterId
                      ? {
                          ...ch,
                          lessons: [
                            ...ch.lessons,
                            {
                              id: uid(),
                              title: input.title?.trim() || 'Nouvelle leçon',
                              videoUrl: input.videoUrl?.trim() || '',
                              duration: input.duration && input.duration > 0 ? input.duration : 0,
                              isFreePreview: input.isFreePreview ?? false,
                            },
                          ],
                        }
                      : ch
                  ),
                }
              : c
          ),
        })),

      deleteLesson: (courseId, chapterId, lessonId) =>
        set((state) => ({
          courses: state.courses.map((c) =>
            c.id === courseId
              ? {
                  ...c,
                  chapters: c.chapters.map((ch) =>
                    ch.id === chapterId ? { ...ch, lessons: ch.lessons.filter((l) => l.id !== lessonId) } : ch
                  ),
                }
              : c
          ),
        })),

      moveLesson: (courseId, chapterId, lessonId, direction) =>
        set((state) => ({
          courses: state.courses.map((c) =>
            c.id === courseId
              ? {
                  ...c,
                  chapters: c.chapters.map((ch) => {
                    if (ch.id !== chapterId) return ch;
                    const index = ch.lessons.findIndex((l) => l.id === lessonId);
                    return { ...ch, lessons: move(ch.lessons, index, direction) };
                  }),
                }
              : c
          ),
        })),
    }),
    { name: 'udemy-studio' }
  )
);

/** Convertit un cours du studio au format du catalogue (pour l'aperçu étudiant). */
export function studioCourseToCourse(course: StudioCourse): Course {
  const chapters: Chapter[] = course.chapters.map((ch, chIndex) => ({
    id: ch.id,
    courseId: course.id,
    title: ch.title,
    position: chIndex,
    lessons: ch.lessons.map((l, lIndex): Lesson => ({
      id: l.id,
      chapterId: ch.id,
      title: l.title,
      videoUrl: l.videoUrl,
      duration: l.duration,
      position: lIndex,
      isFreePreview: l.isFreePreview,
    })),
  }));

  return {
    id: course.id,
    instructorId: 'local-instructor',
    instructor: 'Moi',
    title: course.title,
    slug: course.slug,
    description: course.description,
    price: course.price,
    rating: 0,
    reviews: 0,
    image: course.thumbnailUrl,
    category: course.category,
    level: course.level,
    isPublished: course.isPublished,
    chapters,
  };
}

/** Catalogue complet = seed + cours créés en studio. */
export function useAllCourses(): Course[] {
  const studio = useStudioStore((s) => s.courses);
  const created = studio.map(studioCourseToCourse);
  // Un cours du studio ne doit pas masquer un cours du seed partageant le slug.
  const seedSlugs = new Set(seedCourses.map((c) => c.slug));
  return [...seedCourses, ...created.filter((c) => !seedSlugs.has(c.slug))];
}
