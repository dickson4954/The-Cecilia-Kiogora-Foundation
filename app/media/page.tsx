'use client';

import Image from 'next/image';
import PageHero from '../components/PageHero';

export default function MediaPage() {
  return (
    <main className="min-h-screen" style={{ backgroundColor: '#F8F4E8' }}>
      <PageHero
        title="Media Gallery"
        subtitle="Explore our collection of photos showcasing the impactful work of The Cecilia Kiogora Foundation in communities across Kenya."
        image="/Cecilia (Banner Landscape).webp"
        mobileImage="/About us.png"
      />

      <div className="container mx-auto px-4 sm:px-6 md:px-8 py-6 sm:py-8 md:py-12 lg:py-16">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 max-w-7xl mx-auto mb-8">
          {/* Photo Card 1 */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            <div className="relative h-64 sm:h-72 md:h-80 bg-gray-200">
              <Image
                src="/image.webp"
                alt="Foundation Activity"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
            </div>
            <div className="p-4 sm:p-6">
              <p className="text-sm text-gray-600 mb-2">Nairobi, Kenya</p>
              <h3 className="text-lg sm:text-xl font-bold text-black mb-2">Community Outreach Program</h3>
              <p className="text-sm text-gray-700 mb-4">Engaging with local communities to provide essential support and resources.</p>
              <a
                href="/community-outreach"
                className="inline-flex items-center gap-2 text-black font-semibold hover:gap-3 transition-all"
              >
                <span>Read More</span>
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>

          {/* Photo Card 2 */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            <div className="relative h-64 sm:h-72 md:h-80 bg-gray-200">
              <Image
                src="/image.webp"
                alt="Foundation Activity"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
            </div>
            <div className="p-4 sm:p-6">
              <p className="text-sm text-gray-600 mb-2">Kiambu County, Kenya</p>
              <h3 className="text-lg sm:text-xl font-bold text-black mb-2">Education Initiative</h3>
              <p className="text-sm text-gray-700 mb-4">Supporting educational programs for underprivileged children in rural areas.</p>
              <a
                href="/education-initiative"
                className="inline-flex items-center gap-2 text-black font-semibold hover:gap-3 transition-all"
              >
                <span>Read More</span>
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>

          {/* Photo Card 3 */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            <div className="relative h-64 sm:h-72 md:h-80 bg-gray-200">
              <Image
                src="/image.webp"
                alt="Foundation Activity"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
            </div>
            <div className="p-4 sm:p-6">
              <p className="text-sm text-gray-600 mb-2">Machakos County, Kenya</p>
              <h3 className="text-lg sm:text-xl font-bold text-black mb-2">Healthcare Support</h3>
              <p className="text-sm text-gray-700 mb-4">Providing medical assistance and health education to communities in need.</p>
              <a
                href="/healthcare-support"
                className="inline-flex items-center gap-2 text-black font-semibold hover:gap-3 transition-all"
              >
                <span>Read More</span>
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>

          {/* Photo Card 4 - Cancer Care */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            <div className="relative h-64 sm:h-72 md:h-80 bg-gray-200">
              <Image
                src="/Cancer call.png"
                alt="Cancer Care Support"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
            </div>
            <div className="p-4 sm:p-6">
              <p className="text-sm text-gray-600 mb-2">Nairobi, Kenya</p>
              <h3 className="text-lg sm:text-xl font-bold text-black mb-2">Cancer Care in Kenya</h3>
              <p className="text-sm text-gray-700 mb-4">Supporting cancer patients through awareness walks, survivors day celebrations, and partnerships with leading cancer facilities.</p>
              <a
                href="/cancer-care"
                className="inline-flex items-center gap-2 text-black font-semibold hover:gap-3 transition-all"
              >
                <span>Read More</span>
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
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
