import React from 'react';
import Link from 'next/link';
import { Course } from '@/data/courses';
import { useCartStore } from '@/lib/store/cart-store';
import { Star } from 'lucide-react';

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  const { addToCart } = useCartStore();

  return (
    <div className="border p-4 hover:shadow-lg transition cursor-pointer group bg-white">
      <Link href={`/courses/${course.id}`}>
        <img src={course.image} className="w-full h-40 object-cover mb-4 rounded" alt={course.title} />
        <h3 className="font-bold text-lg leading-tight mb-1 group-hover:text-udemy-purple transition">{course.title}</h3>
        <p className="text-sm text-gray-500 mb-2">{course.instructor}</p>
        <div className="flex items-center gap-1 text-yellow-500 font-bold mb-2">
          <span>{course.rating}</span>
          <Star size={14} fill="currentColor" />
          <span className="text-gray-400 text-xs font-normal">({course.reviews})</span>
        </div>
        <div className="font-bold text-xl mb-4">{course.price} €</div>
      </Link>
      <button 
        onClick={() => addToCart(course.id)}
        className="w-full bg-udemy-purple text-white py-2 font-bold hover:bg-purple-700 transition rounded"
      >
        Ajouter au panier
      </button>
    </div>
  );
}
