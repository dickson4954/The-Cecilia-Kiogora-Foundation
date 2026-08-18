'use client';

export default function Partners() {
  const partners = [
    { name: 'Partner 1', logo: '/image-1.jpeg' },
    { name: 'Partner 2', logo: '/image-2.jpeg' },
    { name: 'Partner 3', logo: '/image-3.jpeg' },
    { name: 'Partner 4', logo: '/image-1.webp' },
    { name: 'Partner 5', logo: '/image-2.webp' },
    { name: 'Partner 6', logo: '/image-3.webp' },
  ];

  return (
    <div className="w-full bg-white py-8 pb-0 md:pb-8 overflow-hidden">
      <div className="text-center mb-6">
        <h3 className="text-2xl md:text-3xl font-bold text-gray-800">Our Partners</h3>
      </div>
      <div className="relative">
        <div className="flex animate-marquee">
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
