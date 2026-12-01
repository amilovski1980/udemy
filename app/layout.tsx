import React from 'react';
import { TabBar, TopNav } from '@/components/iOSNav';
import './globals.css';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="bg-ios-bg min-h-screen pb-24">
        <TopNav />
        <main className="pt-24 px-4 max-w-md mx-auto">
          {children}
        </main>
        <TabBar />
      </body>
    </html>
  );
}
