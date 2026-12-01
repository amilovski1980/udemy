"use client";
import { courses } from '@/data/courses';
import CourseCard from '@/components/CourseCard';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative h-[400px] bg-gray-200 flex items-center px-12">
        <div className="z-10 bg-white p-8 shadow-xl max-w-md">
          <h1 className="text-4xl font-bold mb-4">Apprenez sans limites</h1>
          <p className="text-lg text-gray-600">Découvrez des cours en ligne pour booster votre carrière.</p>
          <Link href="/courses" className="mt-6 inline-block bg-udemy-purple text-white px-6 py-3 font-bold rounded hover:bg-purple-700 transition">
            Explorer les cours
          </Link>
        </div>
        <img src="https://picsum.photos/seed/hero/1200/400" className="absolute inset-0 w-full h-full object-cover" alt="Hero" />
      </section>

      <main className="p-12 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-8">Nos meilleurs cours</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {courses.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </main>
    </div>
  );
}
