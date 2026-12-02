import React from 'react';
import type { Metadata, Viewport } from 'next';
import { TabBar } from '@/components/iOSNav';
import './globals.css';

export const metadata: Metadata = {
  title: 'Roadrunner',
  description: 'Formations Roadrunner, à votre rythme.',
};

// width + initialScale : le rendu suit le zoom et la largeur réelle de l'écran
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#2F5BFF',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="min-h-screen pb-24">
        <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -left-16 w-72 h-72 rounded-full bg-[#2F5BFF]/30 blur-3xl float-a" />
          <div className="absolute top-24 -right-20 w-80 h-80 rounded-full bg-[#7A4DFF]/25 blur-3xl float-b" />
          <div className="absolute bottom-0 left-1/3 w-72 h-72 rounded-full bg-[#FF7A18]/25 blur-3xl float-a" />
        </div>
        <main className="pt-6 px-4 pb-6 max-w-md sm:max-w-2xl lg:max-w-4xl mx-auto">
          {children}
        </main>
        <TabBar />
      </body>
    </html>
  );
}
