'use client';

import Image from 'next/image';
import { useState, useRef, useEffect } from 'react';

interface Tile {
  id: number;
  title: string;
  href: string;
  image: string;
}

const tiles: Tile[] = [
  {
    id: 0,
    title: 'Welcome',
    href: '/foundation/welcome',
    image: '/image 1.jpeg'
  },
  {
    id: 1,
    title: 'Who We Are',
    href: '/foundation/who-we-are',
    image: '/image 2.jpeg'
  },
  {
    id: 2,
    title: 'What We Do',
    href: '/foundation/what-we-do',
    image: '/image 3.jpeg'
  },
  {
    id: 3,
    title: 'Making a Difference',
    href: '/foundation/making-a-difference',
    image: '/image-1.webp'
  },
  {
    id: 4,
    title: 'Apply for Support',
    href: '/foundation/apply-for-support',
    image: '/image-2.webp'
  },
  {
    id: 5,
    title: 'News and Publications',
    href: '/foundation/news-and-publications',
    image: '/image-3.webp'
  },
  {
    id: 6,
    title: 'At The Championships',
    href: '/foundation/at-the-championships',
    image: '/image.webp'
  }
];

export default function FoundationSection() {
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
    <section 
      className="relative w-full min-h-screen py-6 md:py-8 lg:py-10"
      style={{ backgroundColor: 'var(--color-dark-green)' }}
      aria-label="Navigation tiles carousel: Wimbledon Foundation"
    >
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        {/* Title Section */}
        <div className="flex items-center justify-center gap-4 mb-26 md:mb-16 lg:mb-20">
          <div 
            className="w-5 h-5"
            style={{ backgroundColor: 'var(--color-cream)' }}
          />
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center">
            Cecilia Foundation
          </h2>
          <div 
            className="w-5 h-5"
            style={{ backgroundColor: 'var(--color-cream)' }}
          />
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Scroll Container */}
          <div 
            ref={scrollContainerRef}
            className="flex gap-6 md:gap-8 lg:gap-10 overflow-x-auto pb-6 md:pb-8 lg:pb-10 scroll-smooth px-2 hide-scrollbar"
            role="region"
            aria-label="Wimbledon Foundation: scrollable tiles"
            tabIndex={0}
          >
            {tiles.map((tile) => (
              <div key={tile.id} className="flex-shrink-0 w-80">
                <a
                  href={tile.href}
                  className="block group relative rounded-lg shadow-xl border-2 border-transparent hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                  aria-labelledby={`nav-tile-${tile.id}-a11y-title`}
                  tabIndex={0}
                >
                  <span id={`nav-tile-${tile.id}-a11y-title`} className="sr-only">
                    {tile.title}
                  </span>
                  
                  {/* Image */}
                  <div className="relative aspect-[3/4] w-full" aria-hidden="true">
                    <Image
                      src={tile.image}
                      alt=""
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="320px"
                    />
                  </div>

                  {/* Content Below Image */}
                  <div 
                    className="p-8"
                    style={{ backgroundColor: 'var(--color-dark-green)' }}
                    aria-hidden="true"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-white font-semibold text-lg">
                        {tile.title}
                      </span>
                      <svg 
                        className="w-12 h-6 flex-shrink-0 ml-2"
                        fill="none"
                        stroke="white"
                        strokeWidth="2"
                        viewBox="0 0 48 24"
                      >
                        <line x1="0" y1="12" x2="36" y2="12" />
                        <path 
                          strokeLinecap="round" 
                          strokeLinejoin="round" 
                          strokeDasharray="4 2"
                          d="M30 6l6 6-6 6" 
                        />
                      </svg>
                    </div>
                  </div>
                </a>
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={scrollLeft}
            className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
              canScrollLeft 
                ? 'opacity-100 hover:scale-110' 
                : 'opacity-0 pointer-events-none'
            }`}
            style={{ 
              backgroundColor: 'var(--color-cream)',
              color: 'var(--color-dark-green)'
            }}
            aria-label="Scroll carousel left"
            type="button"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={scrollRight}
            className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
              canScrollRight 
                ? 'opacity-100 hover:scale-110' 
                : 'opacity-0 pointer-events-none'
            }`}
            style={{ 
              backgroundColor: 'var(--color-cream)',
              color: 'var(--color-dark-green)'
            }}
            aria-label="Scroll carousel right"
            type="button"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}