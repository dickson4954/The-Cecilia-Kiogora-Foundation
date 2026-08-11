export default function Whatwedo() {
  return (
    <main className="min-h-screen" style={{ backgroundColor: '#EEE6D2' }}>
    <div className="container mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16 lg:py-20">
      <h1 className="text-2xl text-center sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-black mb-3 sm:mb-4 md:mb-6 lg:mb-8">
        What We Do
      </h1>
      <div className="max-w-4xl">
        <p className="text-sm sm:text-base md:text-lg lg:text-xl text-black mb-4 sm:mb-6">
          Discover our programs and initiatives.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-6 sm:mt-8">
          <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-100 rounded-full flex items-center justify-center mb-3 sm:mb-4">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
              </svg>
            </div>
            <h2 className="text-base sm:text-lg md:text-xl font-bold text-black mb-2">Education</h2>
            <p className="text-xs sm:text-sm text-gray-800">
              Providing educational opportunities and resources to underprivileged communities.
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-100 rounded-full flex items-center justify-center mb-3 sm:mb-4">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
              </svg>
            </div>
            <h2 className="text-base sm:text-lg md:text-xl font-bold text-black mb-2">Healthcare</h2>
            <p className="text-xs sm:text-sm text-gray-800">
              Ensuring access to quality healthcare services for communities in need.
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-100 rounded-full flex items-center justify-center mb-3 sm:mb-4">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
              </svg>
            </div>
            <h2 className="text-base sm:text-lg md:text-xl font-bold text-black mb-2">Community Development</h2>
            <p className="text-xs sm:text-sm text-gray-800">
              Building sustainable communities through infrastructure and economic empowerment.
            </p>
          </div>
        </div>
      </div>
    </div>
    </main>
  );
}