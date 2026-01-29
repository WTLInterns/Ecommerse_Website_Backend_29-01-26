'use client';

import { Heart, User, ShoppingBag, Search, Phone } from "lucide-react";

export default function Navbar() {
  return (
    <header className="w-full">
      
      {/* TOP BAR */}
      <div className="bg-[#0A3D1E] text-white text-sm">
        <div className="max-w-7xl mx-auto px-6 py-2 flex justify-between items-center">
          <p>
            We do Bulk & Corporate Gifting too{" "}
            <span className="underline cursor-pointer">Enquire Now</span>
          </p>
          <p className="flex items-center gap-2">
            <Phone size={14} /> Call for bulk order – <b>+919663993971</b>
          </p>
        </div>
      </div>

      {/* MAIN NAV */}
      <div className="bg-[#F3ECE4] border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          
          {/* TOP ROW */}
          <div className="flex items-center justify-between">
            
            {/* LEFT – TOGGLE */}
            <div className="flex rounded-lg overflow-hidden border">
              <button className="px-4 py-2 text-sm bg-white flex items-center gap-2">
                ♡ Personal Gifts
              </button>
              <button className="px-4 py-2 text-sm bg-[#B18A4A] text-white">
                Corporate Gifts
              </button>
              
            </div>

            {/* CENTER – LOGO */}
            <div className="text-center">
              <h1 className="text-3xl font-serif tracking-wide text-[#0A3D1E]">
                BOXUP
              </h1>
              <p className="text-xs tracking-widest text-gray-600">
                LUXURY GIFTING
              </p>
            </div>

            {/* RIGHT – SEARCH & ICONS */}
            <div className="flex items-center gap-4">
              
              {/* SEARCH */}
              <div className="relative">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="text"
                  placeholder="Search for gifts"
                  className="pl-9 pr-4 py-2 rounded-md text-sm outline-none border bg-white"
                />
              </div>

              <Heart className="cursor-pointer" />
              <User className="cursor-pointer" />
              <ShoppingBag className="cursor-pointer" />
            </div>
          </div>

          {/* BOTTOM MENU */}
          <nav className="mt-6 flex items-center justify-between">
            
            <ul className="flex gap-8 text-sm font-medium text-[#0A3D1E]">
              <li className="flex items-center gap-1 cursor-pointer">
                PROMOTIONAL GIFTS <span>▾</span>
              </li>
              <li className="flex items-center gap-1 cursor-pointer">
                CORPORATE GIFTS <span>▾</span>
              </li>
              <li className="cursor-pointer">BULK ENQUIRY</li>

              <li className="flex items-center gap-1 cursor-pointer relative">
                BULK GIFTING
                <span className="ml-1 bg-[#C9A25D] text-white text-[10px] px-2 py-0.5 rounded">
                  NEW
                </span>
              </li>

              <li className="cursor-pointer">ABOUT US</li>
            </ul>

            <button className="bg-[#B18A4A] text-white px-4 py-2 rounded-md text-sm">
              Download Catalogue
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
