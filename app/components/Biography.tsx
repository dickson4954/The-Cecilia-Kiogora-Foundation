export default function Biography() {
  return (
    <div className="container mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16 lg:py-20">
      <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-black mb-3 sm:mb-4 md:mb-6 lg:mb-8">
        Biography
      </h1>
      <div className="max-w-4xl">
        <p className="text-sm sm:text-base md:text-lg lg:text-xl text-black mb-4 sm:mb-6">
          The inspiring story of Cecilia Kiogora.
        </p>
        <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 md:p-8">
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-black mb-3 sm:mb-4">Our Founder</h2>
          <p className="text-sm sm:text-base text-gray-600 mb-4">
            Cecilia Kiogora is a passionate advocate for community development and social change. Her journey began with a simple vision: to create sustainable solutions for the challenges facing communities in Kenya and beyond.
          </p>
          <p className="text-sm sm:text-base text-gray-600">
            Through dedication, perseverance, and unwavering commitment, she has transformed this vision into reality, establishing The Cecilia Kiogora Foundation as a beacon of hope and opportunity for countless individuals.
          </p>
        </div>
      </div>
    </div>
  );
}