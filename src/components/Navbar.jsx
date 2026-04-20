// src/components/Navbar.jsx
// Navigation bar component - appears on all pages
// ORIGINAL APP.JSX LINES: 240-307 (Navbar component)

import React, { useState } from 'react';
import { Trees, Filter, X } from 'lucide-react';
import { navItems } from '../data/mockData';

const Navbar = ({ currentPage, setCurrentPage }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full top-0 z-50 backdrop-blur-md bg-white/95 border-b border-emerald-100 shadow-lg">
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div 
            onClick={() => setCurrentPage('Home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-600 to-green-700 rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-transform">
              <Trees className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-xl font-bold bg-gradient-to-r from-emerald-700 to-green-600 bg-clip-text text-transparent">Verdant</p>
              <p className="text-xs text-emerald-600">Premium Living</p>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-4 flex-wrap">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => setCurrentPage(item)}
                className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all duration-300 ${
                  currentPage === item
                    ? 'bg-gradient-to-r from-emerald-600 to-green-600 text-white shadow-lg'
                    : 'text-gray-700 hover:bg-emerald-50'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 hover:bg-emerald-50 rounded-lg"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Filter className="w-6 h-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="lg:hidden pb-4 space-y-2 animate-fadeIn">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => {
                  setCurrentPage(item);
                  setIsOpen(false);
                }}
                className={`block w-full text-left px-4 py-2 rounded-lg font-medium transition-all ${
                  currentPage === item
                    ? 'bg-emerald-600 text-white'
                    : 'text-gray-700 hover:bg-emerald-50'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
