"use client";
import React from 'react';

export default function LoginPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white border p-8 shadow-lg">
        <h1 className="text-3xl font-bold mb-6 text-center">Connexion</h1>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input type="email" className="w-full border p-2 rounded" placeholder="email@exemple.com" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Mot de passe</label>
            <input type="password" className="w-full border p-2 rounded" placeholder="••••••••" />
          </div>
          <button className="w-full bg-udemy-purple text-white py-3 font-bold rounded hover:bg-purple-700 transition">
            Se connecter
          </button>
        </form>
        <div className="mt-6 text-center text-sm">
          Pas encore de compte ? <a href="#" className="text-udemy-purple font-bold hover:underline">S'inscrire</a>
        </div>
      </div>
    </div>
  );
}
