import PageHero from './PageHero';
import Image from'next/image';
import Link from 'next/link';

export default function Aboutus() {

  return (

    <div style={{ backgroundColor: '#F8F4E8' }}>

      <PageHero
        title="About Us"
        subtitle="Empowering communities, transforming lives through sustainable change"
        image="/Cecilia (Banner Landscape for about us).webp"
        mobileImage="/About us.webp"
      />

      <div className="container mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16 lg:py-20">

      {/* Founder Letter Section */}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 mt-8 sm:mt-12">

        {/* Left Side - Quote and Text */}

        <div className="flex flex-col justify-center lg:order-first order-1">

          <div className="mb-6 sm:mb-8">

            

            <blockquote className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black leading-tight mb-6 sm:mb-8">

              &quot;We didn&apos;t start this to build another brand.&quot;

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

              <Image

                src="/image.svg"

                alt="Cecilia Kiogora"

                width={100}
                height={200}
                className="w-full h-full object-contain"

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

              <Image

                src="/Our mission.webp"

                alt="Our Mission"

                width={400}
                height={250}
                className="w-full h-full object-cover"

              />

            </div>

            <div className="p-4 sm:p-6">

              <h3 className="text-lg sm:text-xl font-bold text-black mb-3 sm:mb-4">Our Mission</h3>

              <p className="text-sm sm:text-base text-gray-800">

                To honor Cecilia&#39;s legacy by:
                <br /><br />
                1. Enabling access to education and mentorship for children, especially from needy or marginalized communities.
                <br /><br />
                2. Promoting health through awareness, screenings, and treatment support.
                <br /><br />
                3. Supporting faith communities to expand their outreach and social impact.

              </p>

            </div>

          </div>

          <div className="bg-white rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-[1rem] rounded-bl-[1rem] shadow-lg overflow-hidden">

            <div className="relative h-48 sm:h-56 overflow-hidden">

              <Image

                src="/Our Vision.webp"

                alt="Our Vision"

                width={400}
                height={250}
                className="w-full h-full object-cover"

              />

            </div>

            <div className="p-4 sm:p-6">

              <h3 className="text-lg sm:text-xl font-bold text-black mb-3 sm:mb-4">Our Vision</h3>

              <p className="text-sm sm:text-base text-gray-800">

                A society where women, children, and communities are empowered through health, education, and faith, living with dignity, hope, and opportunity.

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

            <Link href="/contact" className="inline-block bg-black text-white px-8 sm:px-10 md:px-12 py-3 sm:py-4 rounded-full text-base sm:text-lg font-semibold hover:bg-gray-800 transition-colors duration-300">

              Get Involved

            </Link>

          </div>

        </div>

      </div>

    </div>

    </div>

  );

}