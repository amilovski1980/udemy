"use client";
import React from 'react';
import { BookOpen, Clock, Award, User } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="p-12 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Mon Apprentissage</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-bold mb-4">Mes cours en cours</h2>
          {[1, 2].map(i => (
            <div key={i} className="border p-4 rounded-lg flex gap-4 items-center bg-white shadow-sm">
              <img src={`https://picsum.photos/seed/course${i}/100/60`} className="rounded" alt="Course" />
              <div className="flex-1">
                <h3 className="font-bold">Cours de Développement Fullstack {i}</h3>
                <div className="w-full bg-gray-200 h-2 rounded-full mt-2">
                  <div className="bg-udemy-purple h-2 rounded-full" style={{ width: `${i * 30}%` }}></div>
                </div>
                <p className="text-xs text-gray-500 mt-1">{i * 30}% terminé</p>
              </div>
              <button className="bg-udemy-purple text-white px-4 py-2 rounded font-bold text-sm">Continuer</button>
            </div>
          ))}
        </div>
        <div className="space-y-6">
          <div className="border p-6 rounded-lg bg-white shadow-sm">
            <h2 className="font-bold mb-4 flex items-center gap-2"><User size={20}/> Profil</h2>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
              <div>
                <p className="font-bold">Étudiant Udemy</p>
                <p className="text-xs text-gray-500">Membre depuis 2024</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="p-2 bg-gray-50 rounded">
                <p className="text-xl font-bold">12</p>
                <p className="text-xs text-gray-500">Cours</p>
              </div>
              <div className="p-2 bg-gray-50 rounded">
                <p className="text-xl font-bold">4</p>
                <p className="text-xs text-gray-500">Certificats</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
