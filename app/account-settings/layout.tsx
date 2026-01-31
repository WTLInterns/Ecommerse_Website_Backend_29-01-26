'use client';

import { ReactNode } from 'react';
import Navbar from '../components/Navbar/page';

export default function AccountLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      {children}
    </div>
  );
}
