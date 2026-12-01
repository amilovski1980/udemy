import { courses } from '@/data/courses';
import { notFound } from 'next/navigation';
import { Star, CheckCircle } from 'lucide-react';

export default async function CourseDetailPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const id = params.id;
  const course = courses.find(c => c.id === id);

  if (!course) notFound();

  return (
    <div className="max-w-7xl mx-auto p-6 md:p-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-1 text-yellow-500 font-bold">
              {course.rating} <Star size={16} fill="currentColor" />
            </div>
            <span className="text-gray-500">({course.reviews} avis)</span>
            <span className="text-gray-500">• {course.reviews * 10} étudiants</span>
          </div>
          <p className="text-xl mb-8">Apprenez les compétences les plus demandées avec ce cours complet animé par {course.instructor}.</p>
          
          <div className="border-t pt-8">
            <h2 className="text-2xl font-bold mb-4">Ce que vous allez apprendre</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="flex items-start gap-2 text-gray-700">
                  <CheckCircle size={18} className="text-green-500 mt-1 shrink-0" />
                  <span>Compétence clé n°{i} liée à {course.category}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="border shadow-xl p-6 sticky top-24 rounded-lg bg-white">
            <img src={course.image} className="w-full h-48 object-cover rounded mb-4" alt={course.title} />
            <div className="text-3xl font-bold mb-4">{course.price} €</div>
            <button className="w-full bg-udemy-purple text-white py-3 font-bold text-lg hover:bg-purple-700 transition rounded mb-4">
              Ajouter au panier
            </button>
            <p className="text-center text-xs text-gray-500">30 jours de garantie</p>
          </div>
        </div>
      </div>
    </div>
  );
}
