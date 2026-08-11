export default function Ourteam() {
  return (
    <main className="min-h-screen" style={{ backgroundColor: '#5F8F3A' }}>
    <div className="container  rounded-md mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16 lg:py-12">
      <div className="text-center">
        <h1 className="text-xl bg-white sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-black mb-3 sm:mb-4 md:mb-6 lg:mb-8 py-2 px-4 rounded-lg inline-block">
          Our Team
        </h1>
      </div>
      <div className="max-w-4xl">
        <p className="text-sm sm:text-base md:text-lg lg:text-xl text-black mb-4 sm:mb-6">
          Meet the dedicated people behind our foundation.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-6 sm:mt-8">
          <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 text-center">
            <div className="w-26 h-26 sm:w-20 sm:h-20 bg-gray-200 rounded-full mx-auto mb-3 sm:mb-4 flex items-center justify-center">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            <h2 className="text-base sm:text-lg md:text-xl font-bold text-black mb-1">Cecilia Kiogora</h2>
            <p className="text-xs sm:text-sm text-gray-800">Founder & CEO</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 text-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-200 rounded-full mx-auto mb-3 sm:mb-4 flex items-center justify-center">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            <h2 className="text-base sm:text-lg md:text-xl font-bold text-black mb-1">John Doe</h2>
            <p className="text-xs sm:text-sm text-gray-800">Program Director</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 text-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-200 rounded-full mx-auto mb-3 sm:mb-4 flex items-center justify-center">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            <h2 className="text-base sm:text-lg md:text-xl font-bold text-black mb-1">Jane Smith</h2>
            <p className="text-xs sm:text-sm text-gray-800">Operations Manager</p>
          </div>
        </div>
      </div>
    </div>
  </main>
  );
}