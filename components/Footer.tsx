import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-6 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-1">
          <h2 className="text-2xl font-bold text-white mb-4">UdemyClone</h2>
          <p className="text-gray-400 text-sm">La plateforme leader pour l'apprentissage en ligne.</p>
        </div>
        <div>
          <h3 className="font-bold mb-4">Udemy</h3>
          <ul className="text-gray-400 text-sm space-y-2">
            <li className="hover:text-white cursor-pointer">À propos</li>
            <li className="hover:text-white cursor-pointer">Carrières</li>
            <li className="hover:text-white cursor-pointer">Blog</li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold mb-4">Support</h3>
          <ul className="text-gray-400 text-sm space-y-2">
            <li className="hover:text-white cursor-pointer">Aide</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
            <li className="hover:text-white cursor-pointer">Conditions</li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold mb-4">Légal</h3>
          <ul className="text-gray-400 text-sm space-y-2">
            <li className="hover:text-white cursor-pointer">Confidentialité</li>
            <li className="hover:text-white cursor-pointer">Cookies</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} UdemyClone Inc. Tous droits réservés.
      </div>
    </footer>
  );
}
