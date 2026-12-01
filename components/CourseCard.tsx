import React from 'react';
import Link from 'next/link';
import { Course } from '@/data/courses';
import { useCartStore } from '@/lib/store/cart-store';
import { Star, ArrowRight } from 'lucide-react';

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  const { addToCart } = useCartStore();

  return (
    <div className="ios-card mb-4 group">
      <Link href={`/courses/${course.id}`} className="block">
        <div className="relative h-44 w-full overflow-hidden">
          <img src={course.image} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt={course.title} />
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2 py-1 rounded-full text-[10px] font-bold text-[#007AFF]">
            {course.category}
          </div>
        </div>
        <div className="p-4">
          <h3 className="font-bold text-lg leading-tight mb-1 text-black group-hover:text-[#007AFF] transition-colors">{course.title}</h3>
          <p className="text-xs text-[#8E8E93] mb-2">{course.instructor}</p>
          <div className="flex items-center gap-1 text-yellow-500 font-bold mb-3">
            <span className="text-sm">{course.rating}</span>
            <Star size={12} fill="currentColor" />
            <span className="text-[#8E8E93] text-[10px] font-normal">({course.reviews})</span>
          </div>
          <div className="flex justify-between items-center">
            <div className="font-black text-xl text-black">{course.price} €</div>
            <div className="p-2 bg-[#F2F2F7] rounded-full text-[#007AFF]">
              <ArrowRight size={18} />
            </div>
          </div>
        </div>
      </Link>
      <div className="px-4 pb-4">
        <button 
          onClick={() => addToCart(course.id)}
          className="liquid-button w-full bg-[#007AFF] text-white py-3 font-bold text-sm rounded-2xl shadow-lg shadow-[#007AFF]/20 active:bg-[#0062CC] transition-colors"
        >
          Ajouter au panier
        </button>
      </div>
    </div>
  );
}
