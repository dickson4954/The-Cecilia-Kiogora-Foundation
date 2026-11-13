'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function ReadOurStory() {
  return (
    <div className="relative z-20 w-full py-16 md:py-20 overflow-hidden bg-black">
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Read Our Story
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
            Discover the inspiring journey of The Cecilia Kiogora Foundation and the vision that drives our mission to transform lives.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* About Us Card */}
          <Link href="/aboutus" aria-label="Learn more about the Cecilia Kiogora Foundation" className="group h-full">
            <div className="bg-white rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-[1rem] rounded-bl-[1rem] shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <Image
                  src="/Cecilia (Banner Landscape for about us).webp"
                  alt="About Us"
                  fill
                  sizes="(max-width: 768px) 100vw, 512px"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6 sm:p-8">
                <h3 className="text-xl sm:text-2xl font-bold text-black mb-3">About Us</h3>
                <p className="text-sm sm:text-base text-gray-800 mb-2 font-semibold">
                  Our Pillars
                </p>
                <p className="text-sm sm:text-base text-gray-800 mb-4">
                  Education, Faith, Helping Less Fortunate, and Care for the Sick
                </p>
                <div className="inline-flex items-center gap-2 text-black font-semibold group-hover:gap-3 transition-all">
                  <span>Learn More</span>
                  <svg
                    className="w-5 h-5"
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

          {/* Biography Card */}
          <Link href="/biography" aria-label="Read the biography of Cecilia Kiogora" className="group h-full">
            <div className="bg-white rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-[1rem] rounded-bl-[1rem] shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <Image
                  src="/Cecilia (Banner Landscape).webp"
                  alt="Biography"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6 sm:p-8">
                <h3 className="text-xl sm:text-2xl font-bold text-black mb-3">Our Founder&apos;s Story</h3>
                <p className="text-sm sm:text-base text-gray-800 mb-2 font-semibold">
                  Our Founder
                </p>
                <p className="text-sm sm:text-base text-gray-800 mb-4">
                  Explore the inspiring journey of Cecilia Kiogora and the vision behind our foundation.
                </p>
                <div className="inline-flex items-center gap-2 text-black font-semibold group-hover:gap-3 transition-all">
                  <span>Read Biography</span>
                  <svg
                    className="w-5 h-5"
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
      </div>
    </div>
  );
}
