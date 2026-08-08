export default function Aboutus() {
  return (
    <div className="container mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16 lg:py-20">
      <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-black mb-3 sm:mb-4 md:mb-6 lg:mb-8">
        About Us
      </h1>
      <div className="max-w-4xl">
        <p className="text-sm sm:text-base md:text-lg lg:text-xl text-black mb-4 sm:mb-6">
          Learn more about The Cecilia Kiogora Foundation and our mission.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mt-6 sm:mt-8">
          <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-black mb-2 sm:mb-3">Our Mission</h2>
            <p className="text-sm sm:text-base text-gray-600">
              Empowering communities through education, healthcare, and sustainable development initiatives.
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-black mb-2 sm:mb-3">Our Vision</h2>
            <p className="text-sm sm:text-base text-gray-600">
              Creating a world where every individual has access to opportunities for growth and prosperity.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}