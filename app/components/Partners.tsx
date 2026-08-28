'use client';

import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';

export default function Partners() {
  const partners = [
    { name: 'Partner 1', logo: '/image-1.jpeg' },
    { name: 'Partner 2', logo: '/image-2.jpeg' },
    { name: 'Partner 3', logo: '/image-3.jpeg' },
    { name: 'Partner 4', logo: '/image-1.webp' },
    { name: 'Partner 5', logo: '/image-2.webp' },
    { name: 'Partner 6', logo: '/image-3.webp' },
  ];

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScrollButtons = () => {
    const container = scrollContainerRef.current;
    if (container) {
      setCanScrollLeft(container.scrollLeft > 0);
      setCanScrollRight(
        container.scrollLeft < container.scrollWidth - container.clientWidth
      );
    }
  };

  const scrollLeft = () => {
    const container = scrollContainerRef.current;
    if (container) {
      container.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    const container = scrollContainerRef.current;
    if (container) {
      container.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', checkScrollButtons);
      checkScrollButtons();
      return () => container.removeEventListener('scroll', checkScrollButtons);
    }
  }, []);

  return (
    <div className="relative z-20 w-full bg-white py-10 md:py-12 overflow-hidden">
      <div className="text-center mb-6">
        <h3 className="text-2xl md:text-3xl font-bold text-gray-800">Our Partners</h3>
      </div>
      <div className="relative">
        <div 
          ref={scrollContainerRef}
          className="flex gap-6 md:gap-8 overflow-x-auto pb-6 md:pb-8 scroll-smooth px-2 hide-scrollbar"
        >
          {[...partners, ...partners, ...partners].map((partner, index) => (
            <div
              key={`${partner.name}-${index}`}
              className="flex-shrink-0 mx-8 flex items-center justify-center"
            >
              <div className="w-32 h-16 md:w-40 md:h-20 bg-gray-100 rounded-lg flex items-center justify-center">
                <span className="text-gray-400 text-sm font-medium">{partner.name}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Buttons */}
        <button
          onClick={scrollLeft}
          className={`absolute left-2 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 z-50 ${
            canScrollLeft 
              ? 'opacity-100 hover:scale-110' 
              : 'opacity-0 pointer-events-none'
          }`}
          style={{ 
            backgroundColor: 'var(--color-cream)',
            color: 'var(--color-dark-green)'
          }}
          aria-label="Scroll partners left"
          type="button"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          onClick={scrollRight}
          className={`absolute right-2 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 z-50 ${
            canScrollRight 
              ? 'opacity-100 hover:scale-110' 
              : 'opacity-0 pointer-events-none'
          }`}
          style={{ 
            backgroundColor: 'var(--color-cream)',
            color: 'var(--color-dark-green)'
          }}
          aria-label="Scroll partners right"
          type="button"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
      <div className="flex justify-center mt-6">
        <Link
          href="/partners"
          className="inline-flex items-center gap-1.5 bg-black text-white px-4 py-1.5 sm:px-5 sm:py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors"
        >
          Become a Partner
          <svg
            className="w-5 h-5 flex-shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
}
