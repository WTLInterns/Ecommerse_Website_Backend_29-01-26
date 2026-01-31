'use client';

import { ReactNode } from 'react';
import Navbar from '../components/Navbar/page';

export default function ProductLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      {children}
    </div>
  );
}
