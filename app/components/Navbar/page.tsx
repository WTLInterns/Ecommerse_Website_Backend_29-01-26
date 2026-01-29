// app/components/Navbar/page.tsx
'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiSearch, FiHeart, FiUser, FiTruck, FiShoppingBag, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

const Navbar = () => {
  const pathname = usePathname();
  const [activeTab, setActiveTab] = useState(pathname === '/corporate-gifts' ? 'corporate' : 'personal');
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (activeDropdown && dropdownRefs.current[activeDropdown]) {
        if (!dropdownRefs.current[activeDropdown]?.contains(event.target as Node)) {
          setActiveDropdown(null);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [activeDropdown]);

  const toggleDropdown = (name: string) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  return (
    <div className="w-full font-sans">
      {/* Top Announcement Bar */}
     <div className="bg-teal-900 text-white text-sm py-2 px-4">
  <div className="max-w-7xl mx-auto flex justify-between items-center">
    <div className="flex items-center">
      <span>We do Bulk & Corporate Gifting too</span>
      <Link href="/corporate-gifts" className="ml-2 font-semibold underline">Enquire Now</Link>
    </div>
  <div className="flex items-center gap-2 cursor-pointer  hover:text-red-600 transition">
  <FiTruck className="w-4 h-4" />
  <span className="text-sm font-medium">Track your order</span>
 
</div>
  </div>
</div>

      {/* Main Navigation */}
      <div className="bg-amber-50 px-6 py-3">
        {/* Tabs */}
        <div className="flex mb-3">
          <Link 
            href="/"
            onClick={() => setActiveTab('personal')}
            className={`flex items-center px-4 py-1.5 rounded-l-md text-sm font-medium ${
              activeTab === 'personal' 
                ? 'bg-amber-900 text-white' 
                : 'bg-white text-amber-900 border border-amber-200'
            }`}
          >
            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
            </svg>
            Personal Gifts
          </Link>
          <Link 
            href="/corporate-gifts"
            onClick={() => setActiveTab('corporate')}
            className={`flex items-center px-4 py-1.5 text-sm font-medium border-t border-b border-amber-200 ${
              activeTab === 'corporate' 
                ? 'bg-amber-900 text-white' 
                : 'bg-white text-amber-900'
            }`}
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Corporate Gifts
          </Link>
          <Link 
            href="/wholesale"
            onClick={() => setActiveTab('wholesale')}
            className={`flex items-center px-4 py-1.5 rounded-r-md text-sm font-medium ${
              activeTab === 'wholesale' 
                ? 'bg-amber-900 text-white' 
                : 'bg-white text-amber-900 border border-amber-200 border-l-0'
            }`}
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
            Wholesale / Distributor
          </Link>
        </div>

        {/* Logo, Search, Icons */}
        <div className="flex items-center py-3">
          <div className="flex-shrink-0">
            <img 
              src="/images/logo.png" 
              alt="B BOXUP Luxury Gifting" 
              className="h-10 w-auto"
            />
          </div>
          
          <div className="flex-1 flex justify-start">
            <div className="relative w-full max-w-md ml-170">
              <input
                type="text"
                placeholder="Search for gifts"
                className="w-full py-2 pl-4 pr-10 text-sm border border-amber-200 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <FiSearch className="absolute right-3 top-2.5 text-amber-400" />
            </div>
          </div>
          
          <div className="flex space-x-6 mr-7">
            <button className="text-amber-900 hover:text-amber-700">
              <FiHeart size={20} />
            </button>
            <button className="text-amber-900 hover:text-amber-700">
              <FiUser size={20} />
            </button>
            <button className="text-amber-900 hover:text-amber-700">
              <FiShoppingBag size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* WhatsApp Float Button */}
      <div className="fixed bottom-6 right-6 bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600 transition-colors">
        <FaWhatsapp size={24} />
      </div>
    </div>
  );
};

export default Navbar;