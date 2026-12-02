import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { courses, allLessons } from '@/data/courses';

export interface Enrollment {
  courseId: string;
  enrolledAt: string;
}

interface EnrollmentState {
  enrollments: Enrollment[];
  /** lessonId -> terminé */
  progress: Record<string, boolean>;
  enroll: (courseId: string) => void;
  isEnrolled: (courseId: string) => boolean;
  toggleLesson: (lessonId: string) => void;
  isCompleted: (lessonId: string) => boolean;
  courseProgress: (courseId: string) => number;
  reset: () => void;
}

export const useEnrollmentStore = create<EnrollmentState>()(
  persist(
    (set, get) => ({
      enrollments: [],
      progress: {},
      enroll: (courseId) =>
        set((state) =>
          state.enrollments.some((e) => e.courseId === courseId)
            ? state
            : {
                enrollments: [
                  ...state.enrollments,
                  { courseId, enrolledAt: new Date().toISOString() },
                ],
              }
        ),
      isEnrolled: (courseId) => get().enrollments.some((e) => e.courseId === courseId),
      toggleLesson: (lessonId) =>
        set((state) => {
          const next = { ...state.progress };
          if (next[lessonId]) delete next[lessonId];
          else next[lessonId] = true;
          return { progress: next };
        }),
      isCompleted: (lessonId) => Boolean(get().progress[lessonId]),
      courseProgress: (courseId) => {
        const course = courses.find((c) => c.id === courseId);
        if (!course) return 0;
        const lessons = allLessons(course);
        if (lessons.length === 0) return 0;
        const done = lessons.filter((l) => get().progress[l.id]).length;
        return Math.round((done / lessons.length) * 100);
      },
      reset: () => set({ enrollments: [], progress: {} }),
    }),
    { name: 'udemy-enrollments' }
  )
);
