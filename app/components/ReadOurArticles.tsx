'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useRef, useEffect } from 'react';

export default function ReadOurArticles() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const articles = [
    {
      title: 'Cancer Care in Kenya',
      description: 'Kenya records 35,867 new cancer cases annually. We support cancer patients through awareness walks, survivors day celebrations, and partnerships with leading cancer facilities.',
      location: 'Nairobi, Kenya',
      image: '/Cancer call.webp',
      link: '/cancer-care'
    },
    {
      title: 'Community Outreach Program',
      description: 'Delivering food packages, hygiene supplies, and mentorship programs to families across Nairobi\'s informal settlements and Kiambu County.',
      location: 'Nairobi, Kenya',
      image: '/image.webp',
      link: '/community-outreach'
    },
    {
      title: 'Education Initiative',
      description: 'Paying school fees, supplying learning materials, and mentoring students so children in rural Kenya can stay in school.',
      location: 'Kiambu County, Kenya',
      image: '/image.webp',
      link: '/education-initiative'
    }
  ];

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
    <div className="relative z-20 w-full py-16 md:py-20 overflow-hidden" style={{ backgroundColor: '#ffffff' }}>
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-4">
            Read Our Articles
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-800 max-w-2xl mx-auto">
            Stay updated with our latest stories, initiatives, and impact stories from communities across Kenya.
          </p>
        </div>

        <div className="relative">
          {/* Mobile Scroll Container */}
          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto pb-6 scroll-smooth px-2 hide-scrollbar md:hidden"
            role="region"
            aria-label="Articles carousel"
            tabIndex={0}
          >
            {articles.map((article, index) => (
              <div key={index} className="flex-shrink-0 w-80">
                <Link href={article.link} className="group block">
                  <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 ease-out h-full">
                    <div className="relative h-48 sm:h-56 overflow-hidden">
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                        sizes="320px"
                      />
                    </div>
                    <div className="p-4 sm:p-6">
                      <p className="text-sm text-gray-600 mb-2 transition-colors duration-300 group-hover:text-gray-800">{article.location}</p>
                      <h3 className="text-lg sm:text-xl font-bold text-black mb-2 transition-colors duration-300 group-hover:text-gray-700">{article.title}</h3>
                      <p className="text-sm text-gray-700 mb-4">{article.description}</p>
                      <div className="inline-flex items-center gap-2 text-black font-semibold group-hover:gap-3 transition-all duration-300">
                        <span className="group-hover:underline underline-offset-4 decoration-2 transition-all duration-300">Read More</span>
                        <svg aria-hidden="true"
                          className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>

          {/* Desktop Grid */}
          <div className="hidden md:grid md:grid-cols-2 gap-6 sm:gap-8 max-w-7xl mx-auto">
            {/* Main Featured Article - Cancer Care in Kenya */}
            <Link href={articles[0].link} className="group">
              <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 ease-out h-full">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={articles[0].image}
                    alt={articles[0].title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                    sizes="(max-width: 500px) 100vw, (max-width700px) 50vw, 50vw"
                  />
                </div>
                <div className="p-4 sm:p-5">
                  <p className="text-sm text-gray-600 mb-2 transition-colors duration-300 group-hover:text-gray-800">{articles[0].location}</p>
                  <h3 className="text-lg sm:text-xl font-bold text-black mb-2 transition-colors duration-300 group-hover:text-gray-700">{articles[0].title}</h3>
                  <p className="text-sm text-gray-700 mb-2">{articles[0].description}</p>
                  <div className="inline-flex items-center gap-2 text-black font-semibold group-hover:gap-3 transition-all duration-300">
                    <span className="group-hover:underline underline-offset-4 decoration-2 transition-all duration-300">Read More</span>
                    <svg aria-hidden="true"
                      className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>

            {/* Stacked Articles on the Right */}
            <div className="flex flex-col gap-4 sm:gap-5">
              {articles.slice(1, 3).map((article, index) => (
                <Link key={index} href={article.link} className="group">
                  <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 ease-out h-full">
                    <div className="relative h-40 sm:h-44 overflow-hidden">
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
                      />
                    </div>
                    <div className="p-3 sm:p-4">
                      <p className="text-xs sm:text-sm text-gray-600 mb-1 transition-colors duration-300 group-hover:text-gray-800">{article.location}</p>
                      <h3 className="text-sm sm:text-base font-bold text-black mb-1 transition-colors duration-300 group-hover:text-gray-700">{article.title}</h3>
                      <p className="text-xs sm:text-sm text-gray-700 mb-3">{article.description}</p>
                      <div className="inline-flex items-center gap-2 text-black font-semibold group-hover:gap-3 transition-all duration-300">
                        <span className="group-hover:underline underline-offset-4 decoration-2 transition-all duration-300 text-xs sm:text-sm">Read More</span>
                        <svg aria-hidden="true"
                          className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Mobile Navigation Buttons */}
          <button
            onClick={scrollLeft}
            className={`md:hidden absolute left-2 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 z-50 ${
              canScrollLeft
                ? 'opacity-100 hover:scale-110'
                : 'opacity-0 pointer-events-none'
            }`}
            style={{
              backgroundColor: '#F8F4E8',
              color: '#0B5A36'
            }}
            aria-label="Scroll carousel left"
            type="button"
          >
            <svg aria-hidden="true" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={scrollRight}
            className={`md:hidden absolute right-2 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 z-50 ${
              canScrollRight
                ? 'opacity-100 hover:scale-110'
                : 'opacity-0 pointer-events-none'
            }`}
            style={{
              backgroundColor: '#F8F4E8',
              color: '#0B5A36'
            }}
            aria-label="Scroll carousel right"
            type="button"
          >
            <svg aria-hidden="true" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className="text-center mt-12">
          <Link
            href="/media"
            className="inline-flex items-center gap-2 bg-black text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full text-sm sm:text-base font-medium hover:bg-gray-800 transition-colors"
          >
            View All Media
            <svg aria-hidden="true"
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
      </div>
    </div>
  );
}
