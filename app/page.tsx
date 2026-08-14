'use client';

import { useEffect } from 'react';
import gsap from 'gsap';

export default function Home() {
  useEffect(() => {
    // Animate navbar and homepage elements after preloader
    const timer = setTimeout(() => {
      const tl = gsap.timeline();

      // Animate navbar down
      const navbar = document.querySelector('nav');
      if (navbar) {
        tl.to('nav', {
          y: '0%',
          duration: 1,
          ease: 'power3.out'
        });
      }

      // Animate hero title
      const heroTitle = document.querySelector('.hero-title');
      if (heroTitle) {
        tl.to('.hero-title', {
          opacity: 1,
          duration: 1,
          ease: 'power3.out'
        }, '-=0.5');
      }

      // Animate hero description
      const heroDesc = document.querySelector('.hero-desc');
      if (heroDesc) {
        tl.to('.hero-desc', {
          opacity: 1,
          duration: 1,
          ease: 'power3.out'
        }, '-=0.7');
      }

      // Animate CTA button
      const buttons = document.querySelectorAll('.homepage button');
      if (buttons.length > 0) {
        tl.to('.homepage button', {
          scale: 1,
          translateX: '0%',
          duration: 1,
          ease: 'power3.out'
        }, '-=0.7');
      }
    }, 10000); // Wait even longer for all preloader animations to complete

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="container mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16 lg:py-20 relative min-h-screen homepage">
      <div className="relative z-10 h-full flex flex-col justify-between">
        <div>
          <h1 className="hero-title text-3xl sm:text-7xl md:text-8xl lg:text-7xl xl:text-8xl font-bold text-white mb-3 sm:mb-4 md:mb-6 lg:mb-8 text-center opacity-0" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)' }}>
            Cecilia Kiogora Foundation
          </h1>
          <p className="hero-desc text-base sm:text-2xl md:text-3xl lg:text-3xl text-white max-w-xl sm:max-w-2xl md:max-w-3xl text-center mx-auto mb-8 sm:mb-12 md:mb-16 opacity-0" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)' }}>
            Making a difference in our community through dedicated service and commitment.
          </p>
        </div>
        <div className="flex justify-center mb-12 sm:mb-16 md:mb-20">
          <button className="bg-black text-white px-8 py-4 sm:px-8 sm:py-4 md:px-10 md:py-5 rounded-full text-sm sm:text-base md:text-lg font-medium hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 scale-0 relative z-10" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)' }}>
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
        </div>
      </div>
    </div>
  );
}
