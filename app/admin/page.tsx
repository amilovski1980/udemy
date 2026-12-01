"use client";
import { LayoutDashboard, BookOpen, Users, DollarSign, Trash2, Edit } from 'lucide-react';
import { courses } from '@/data/courses';

export default function AdminPage() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-udemy-dark text-white p-6">
        <h2 className="text-2xl font-bold mb-10">Admin Panel</h2>
        <nav className="space-y-4">
          <div className="flex items-center gap-3 p-3 bg-udemy-purple rounded cursor-pointer"><LayoutDashboard size={20}/> Dashboard</div>
          <div className="flex items-center gap-3 p-3 hover:bg-gray-700 rounded cursor-pointer"><BookOpen size={20}/> Cours</div>
          <div className="flex items-center gap-3 p-3 hover:bg-gray-700 rounded cursor-pointer"><Users size={20}/> Étudiants</div>
          <div className="flex items-center gap-3 p-3 hover:bg-gray-700 rounded cursor-pointer"><DollarSign size={20}/> Revenus</div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10">
        <header className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold">Tableau de Bord</h1>
          <button className="bg-udemy-purple text-white px-4 py-2 rounded font-bold">+ Nouveau Cours</button>
        </header>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-lg shadow border-l-4 border-blue-500">
            <p className="text-gray-500">Total Étudiants</p>
            <h3 className="text-3xl font-bold">12,450</h3>
          </div>
          <div className="bg-white p-6 rounded-lg shadow border-l-4 border-green-500">
            <p className="text-gray-500">Revenus Mensuels</p>
            <h3 className="text-3xl font-bold">45,200 €</h3>
          </div>
          <div className="bg-white p-6 rounded-lg shadow border-l-4 border-purple-500">
            <p className="text-gray-500">Cours Actifs</p>
            <h3 className="text-3xl font-bold">{courses.length}</h3>
          </div>
        </div>

        {/* Course Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="p-4">Cours</th>
                <th className="p-4">Prix</th>
                <th className="p-4">Ventes</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {courses.map(course => (
                <tr key={course.id} className="border-b hover:bg-gray-50">
                  <td className="p-4 font-medium">{course.title}</td>
                  <td className="p-4">{course.price} €</td>
                  <td className="p-4">{course.reviews}</td>
                  <td className="p-4 text-right flex justify-end gap-3">
                    <Edit size={18} className="text-blue-500 cursor-pointer" />
                    <Trash2 size={18} className="text-red-500 cursor-pointer" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
