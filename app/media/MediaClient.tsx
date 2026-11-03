'use client';

import Image from 'next/image';
import PageHero from '../components/PageHero';

export default function MediaClient() {
  return (
    <main className="min-h-screen" style={{ backgroundColor: '#F8F4E8' }}>
      <PageHero
        title="Media Gallery"
        subtitle="Explore our collection of photos showcasing the impactful work of The Cecilia Kiogora Foundation in communities across Kenya."
        image="/Cecilia (Banner Landscape).webp"
        mobileImage="/About us.webp"
      />

      <div className="container mx-auto px-4 sm:px-6 md:px-8 py-6 sm:py-8 md:py-12 lg:py-16">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12 max-w-7xl mx-auto mb-8">
          {/* Photo 1 */}
          <div className="group">
            <div className="relative h-64 sm:h-72 md:h-80 bg-gray-200 rounded-lg overflow-hidden">
              <Image
                src="/image.webp"
                alt="Community Outreach Program in Nairobi"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
            </div>
            <p className="text-sm text-black mt-2 text-center">Nairobi, Kenya</p>
          </div>

          {/* Photo 2 */}
          <div className="group">
            <div className="relative h-64 sm:h-72 md:h-80 bg-gray-200 rounded-lg overflow-hidden">
              <Image
                src="/image.webp"
                alt="Education Initiative in Kiambu County"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
            </div>
            <p className="text-sm text-black mt-2 text-center">Kiambu County, Kenya</p>
          </div>

          {/* Photo 3 */}
          <div className="group">
            <div className="relative h-64 sm:h-72 md:h-80 bg-gray-200 rounded-lg overflow-hidden">
              <Image
                src="/Cancer call.webp"
                alt="Cancer Care Support in Nairobi"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
            </div>
            <p className="text-sm text-black mt-2 text-center">Nairobi, Kenya</p>
          </div>
        </div>

        <div className="text-center">
          <p className="text-base sm:text-lg text-gray-700 mb-4">
            Photos taken during our foundation activities across various locations in Kenya
          </p>
          <a
            href="https://drive.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-black text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors text-base sm:text-lg"
          >
            See More
          </a>
        </div>
      </div>
    </main>
  );
}
