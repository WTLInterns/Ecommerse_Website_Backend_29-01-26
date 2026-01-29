'use client';

import Navbar from './components/Navbar/page';
import Hero from './components/Home/page';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      {/* Add more sections here as needed */}
    </main>
  );
}
