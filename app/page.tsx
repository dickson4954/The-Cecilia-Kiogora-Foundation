'use client';

import Partners from './components/Partners';
import Link from 'next/link';

export default function Home() {

  return (
    <div className="relative min-h-screen homepage">
      <div className="absolute inset-0 -z-10 min-h-full" style={{ backgroundColor: '#7BC043' }}>
        <div className="absolute inset-0 bg-black/20"></div>
      </div>
      <div className="container mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16 lg:py-20 relative z-10 min-h-full flex flex-col justify-between">
        <div>
          <h1 className="hero-title text-8xl sm:text-14xl md:text-8xl lg:text-7xl xl:text-8xl font-bold text-white mb-3 sm:mb-4 md:mb-6 lg:mb-8 text-center" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)' }}>
            Cecilia Kiogora Foundation
          </h1>
          <p className="hero-desc text-base sm:text-5xl md:text-7xl lg:text-3xl text-white max-w-xl sm:max-w-2xl md:max-w-3xl text-center mx-auto mb-8 sm:mb-12 md:mb-16" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)' }}>
            Making a difference in our community through dedicated service and commitment.
          </p>
        </div>
        <div className="flex justify-center mb-12 sm:mb-16 md:mb-20">
          <Link href="/media">
            <button className="bg-black text-white px-8 py-4 sm:px-8 sm:py-4 md:px-10 md:py-5 rounded-full text-sm sm:text-base md:text-lg font-medium hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 relative z-10" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)' }}>
              <p className="cta-label relative z-10" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)' }}>Media</p>
              <svg 
                className="w-6 h-6 flex-shrink-0 relative z-10"
                fill="none"
                stroke="white"
                strokeWidth="2"
                viewBox="0 0 48 24"
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)' }}
              >
                <line x1="0" y1="12" x2="36" y2="12" />
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeDasharray="4 2"
                  d="M30 6l6 6-6 6" 
                />
              </svg>
            </button>
          </Link>
        </div>
      </div>
      <Partners />
    </div>
  );
}
