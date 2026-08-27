export default function Aboutus() {

  return (

    <div className="container mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16 lg:py-20" style={{ backgroundColor: '#F8F4E8' }}>

      

      {/* Hero Section */}

      <div className="relative rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-[1rem] rounded-bl-[1rem] overflow-hidden shadow-2xl mb-8 sm:mb-12">

        <div className="relative h-64 sm:h-80 md:h-96 lg:h-[28rem]">

          <img 

            src="/hero-bg.webp" 

            alt="Hero Background" 

            className="w-full h-full object-cover object-center"

          />

          <div className="absolute inset-0 bg-black/40 flex items-center justify-bottom">

            <div className="text-center px-4">

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-4 sm:mb-6">

                About Us

              </h1>

              <p className="text-base sm:text-lg md:text-xl text-white/90 max-w-2xl mx-auto">

                Empowering communities, transforming lives through sustainable change

              </p>

            </div>

          </div>

        </div>

      </div>

      

      {/* Founder Letter Section */}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 mt-8 sm:mt-12">

        {/* Left Side - Quote and Text */}

        <div className="flex flex-col justify-center lg:order-first order-1">

          <div className="mb-6 sm:mb-8">

            

            <blockquote className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black leading-tight mb-6 sm:mb-8">

              "We didn't start this to build another brand."

            </blockquote>

            <p className="text-base sm:text-lg md:text-xl text-gray-800 leading-relaxed mb-6 sm:mb-8">

              We started this foundation with a simple belief: that every person deserves access to quality education, healthcare, and the opportunity to build a better life. Our work is driven by the communities we serve, and we are committed to creating lasting, sustainable change that empowers individuals and transforms lives.

            </p>

          </div>

        </div>

        

        {/* Right Side - Image Card */}

        <div className="flex flex-col items-center justify-center lg:order-last order-2">

          <div className="relative w-full max-w-md">

            {/* Main Card with Irregular Shape */}

            <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-[1rem] rounded-bl-[1rem] overflow-hidden shadow-2xl">

              {/* Founder Image */}

              <img 

                src="/cosmos 2.webp" 

                alt="Cecilia Kiogora" 

                className="w-full h-full object-cover"

              />

            </div>

          </div>

          

          {/* Founder Info */}

          <div className="mt-6 text-center">

            <h3 className="text-lg sm:text-xl font-bold text-black">

              Cecilia Kiogora

            </h3>

            <p className="text-sm sm:text-base text-gray-600">

              Founder of The Cecilia Kiogora Foundation

            </p>

          </div>

        </div>

      </div>

      

      {/* Mission and Vision Cards */}

      <div className="max-w-4xl mt-12 sm:mt-16">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-18">

          <div className="bg-white rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-[1rem] rounded-bl-[1rem] shadow-lg overflow-hidden">

            <div className="relative h-48 sm:h-56 overflow-hidden">

              <img 

                src="/image-1.webp" 

                alt="Our Mission" 

                className="w-full h-full object-cover"

              />

            </div>

            <div className="p-4 sm:p-6">

              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-black mb-2 sm:mb-3">Our Mission</h2>

              <p className="text-sm sm:text-base text-gray-800">

                Empowering communities through education, healthcare, and sustainable development initiatives.

              </p>

            </div>

          </div>

          <div className="bg-white rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-[1rem] rounded-bl-[1rem] shadow-lg overflow-hidden">

            <div className="relative h-48 sm:h-56 overflow-hidden">

              <img 

                src="/image-2.webp" 

                alt="Our Vision" 

                className="w-full h-full object-cover"

              />

            </div>

            <div className="p-4 sm:p-6">

              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-black mb-2 sm:mb-3">Our Vision</h2>

              <p className="text-sm sm:text-base text-gray-800">

                Creating a world where every individual has access to opportunities for growth and prosperity.

              </p>

            </div>

          </div>

        </div>

      </div>

      

      {/* Outro Section */}

      <div className="mt-16 sm:mt-20 lg:mt-24">

        <div className="bg-white rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-[1rem] rounded-bl-[1rem] shadow-lg overflow-hidden">

          <div className="p-8 sm:p-12 md:p-16 text-center">

            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-4 sm:mb-6">

              Join Our Journey

            </h2>

            <p className="text-base sm:text-lg md:text-xl text-gray-800 max-w-3xl mx-auto mb-8 sm:mb-10">

              Together, we can create lasting change. Your support helps us continue our mission to empower communities and transform lives through education, healthcare, and sustainable development.

            </p>

            <button className="bg-black text-white px-8 sm:px-10 md:px-12 py-3 sm:py-4 rounded-full text-base sm:text-lg font-semibold hover:bg-gray-800 transition-colors duration-300">

              Get Involved

            </button>

          </div>

        </div>

      </div>

    </div>

  );

}