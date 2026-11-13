'use client';

import Link from 'next/link';

export default function Partners() {
  const partners = [
    { name: 'Partner 1', logo: '/image-1.webp' },
    { name: 'Partner 2', logo: '/image-2.webp' },
    { name: 'Partner 3', logo: '/image-3.webp' },
    { name: 'Partner 4', logo: '/image-1.webp' },
    { name: 'Partner 5', logo: '/image-2.webp' },
    { name: 'Partner 6', logo: '/image-3.webp' },
  ];

  return (
    <div className="relative z-20 w-full py-10 md:py-12 overflow-hidden" style={{ backgroundColor: '#F8F4E8' }}>
      <div className="text-center mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Our Partners</h2>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 px-4 md:px-8">
        {partners.map((partner, index) => (
          <div
            key={`${partner.name}-${index}`}
            className="flex items-center justify-center"
          >
            <div className="w-32 h-16 md:w-40 md:h-20 bg-gray-100 rounded-lg flex items-center justify-center">
              <span className="text-gray-700 text-sm font-medium">{partner.name}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center mt-6">
        <Link
          href="/partners"
          className="inline-flex items-center gap-1.5 bg-black text-white px-4 py-1.5 sm:px-5 sm:py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors"
        >
          Become a Partner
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
  );
}
