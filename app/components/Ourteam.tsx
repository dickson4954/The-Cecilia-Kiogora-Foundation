'use client';

import { useEffect } from 'react';
import gsap from 'gsap';

export default function Ourteam() {
  useEffect(() => {
    // Animate navbar down on page load
    const navbar = document.querySelector('nav');
    if (navbar) {
      gsap.to('nav', {
        y: '0%',
        duration: 1,
        ease: 'power3.out'
      });
    }
  }, []);

  return (
    <main className="min-h-screen" style={{ backgroundColor: '#5F8F3A' }}>
    <div className="container  rounded-md mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16 lg:py-12">
      <div className="text-center">
        <h1 className="text-xl bg-white sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-black mb-3 sm:mb-4 md:mb-6 lg:mb-8 py-2 px-4 rounded-lg inline-block">
          Our Team
        </h1>
      </div>
      <div className="max-w-7xl">
        <p className="text-sm sm:text-base md:text-lg lg:text-xl text-black mb-4 sm:mb-6">
          Meet the dedicated people behind our foundation.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10 xl:gap-20 mt-6 sm:mt-8">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="h-48 rounded-lg bg-gray-200 flex items-center justify-center">
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            <div className="p-4 sm:p-6">
              <h2 className="text-xl sm:text-2xl font-bold text-black mb-1">Cecilia Kiogora</h2>
              <p className="text-sm text-gray-600 mb-4">Founder & CEO</p>
              <div className="flex items-center justify-between">
                <button className="bg-black text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">
                  View More
                </button>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="h-48 rounded-lg bg-gray-200 flex items-center justify-center">
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            <div className="p-4 sm:p-6">
              <h2 className="text-xl sm:text-2xl font-bold text-black mb-1">John Doe</h2>
              <p className="text-sm text-gray-600 mb-4">Program Director</p>
              <div className="flex items-center justify-between">
                <button className="bg-black text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">
                  View More
                </button>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="h-48 rounded-lg bg-gray-200 flex items-center justify-center">
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            <div className="p-4 sm:p-6">
              <h2 className="text-xl sm:text-2xl font-bold text-black mb-1">Jane Smith</h2>
              <p className="text-sm text-gray-600 mb-4">Operations Manager</p>
              <div className="flex items-center justify-between">
                <button className="bg-black text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">
                  View More
                </button>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="h-48 rounded-lg bg-gray-200 flex items-center justify-center">
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            <div className="p-4 sm:p-6">
              <h2 className="text-xl sm:text-2xl font-bold text-black mb-1">Michael Johnson</h2>
              <p className="text-sm text-gray-600 mb-4">Finance Director</p>
              <div className="flex items-center justify-between">
                <button className="bg-black text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">
                  View More
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>
  );
}