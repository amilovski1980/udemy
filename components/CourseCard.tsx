import React from 'react';
import Link from 'next/link';
import { Course, LEVEL_LABELS, allLessons, formatDuration } from '@/data/courses';
import { Star, ArrowRight, Clock, Users } from 'lucide-react';

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  const lessonsCount = allLessons(course).length;

  return (
    <div className="ios-card mb-1 group">
      <Link href={`/courses/${course.slug}`} className="block">
        <div className="relative h-44 w-full overflow-hidden">
          <img
            src={course.image}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            alt={course.title}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#10173A]/60 via-transparent to-transparent" />
          <div className="absolute top-3 right-3 glass rounded-full px-2.5 py-1 text-[10px] font-bold text-[#10173A]">
            {course.category}
          </div>
          <div className="absolute top-3 left-3 bg-[#10173A]/55 backdrop-blur-md rounded-full px-2.5 py-1 text-[10px] font-bold text-white">
            {LEVEL_LABELS[course.level]}
          </div>
        </div>
        <div className="p-4">
          <h3 className="font-black text-lg leading-tight mb-1 text-[#10173A] group-hover:text-[#2F5BFF] transition-colors">
            {course.title}
          </h3>
          <p className="text-xs text-[#6C7495] mb-2">{course.instructor}</p>
          <div className="flex items-center gap-1 text-[#FFB703] font-bold mb-3">
            <span className="text-sm">{course.rating}</span>
            <Star size={12} fill="currentColor" />
            <span className="text-[#6C7495] text-[10px] font-normal">({course.reviews})</span>
          </div>
          <div className="flex items-center gap-3 text-[#6C7495] text-[11px] mb-3">
            <span className="flex items-center gap-1">
              <Clock size={12} /> {formatDuration(allLessons(course).reduce((t, l) => t + l.duration, 0))}
            </span>
            <span className="flex items-center gap-1">
              <Users size={12} /> {lessonsCount} leçons
            </span>
          </div>
          <div className="flex justify-between items-center">
            <div className="font-black text-xl text-[#10173A]">{course.price} €</div>
            <div className="p-2 rounded-full text-white bg-gradient-to-br from-[#2F5BFF] to-[#7A4DFF] shadow-md shadow-[#2F5BFF]/30">
              <ArrowRight size={18} />
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
