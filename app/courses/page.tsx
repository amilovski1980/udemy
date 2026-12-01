"use client";
import { courses } from '@/data/courses';
import CourseCard from '@/components/CourseCard';

export default function CoursesPage() {
  return (
    <div className="p-12 max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Tous nos cours</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {courses.map(course => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
}
