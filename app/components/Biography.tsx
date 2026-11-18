'use client';

import PageHero from './PageHero';
import Image from 'next/image';

export default function Biography() {

  return (
    <div style={{ backgroundColor: '#F8F4E8' }}>
      <PageHero
        title="Biography"
        subtitle="In loving memory of Rugoji Cecilia Ncekei - her legacy lives on"
        image="/Cecilia (Banner Landscape).webp"
        mobileImage="/Cecilia  mobile.webp"
      />

      <div className="container mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 mt-8 sm:mt-12">
          <div className="flex flex-col justify-center lg:order-first order-1">
            <div className="max-w-4xl">
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-black mb-4 sm:mb-6">
                The inspiring story and lasting legacy of Rugoji Cecilia Ncekei (born 16 November 1969).
              </p>
              <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 md:p-8">
                <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-black mb-3 sm:mb-4">In Loving Memory of Our Founder</h2>
                <p className="text-sm sm:text-base text-gray-800 mb-4">
                  Rugoji Cecilia Ncekei was a passionate advocate for community development and social change. Her journey began with a simple vision: to create sustainable solutions for the challenges facing communities in Kenya and beyond.
                </p>
                <p className="text-sm sm:text-base text-gray-800 mb-4">
                  Though she is no longer with us, her legacy lives on through the foundation she established. She was married to <a href="https://kise.ac.ke/norman-kiogora/" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:text-blue-800 hover:underline">Norman Kiogora</a>, and together they were blessed with three children: Tim Kiogora, Mark Kiogora, and Gloria Kiogora. Her family continues to honor her memory by carrying forward her vision.
                </p>
                <p className="text-sm sm:text-base text-gray-800">
                  Through dedication, perseverance, and unwavering commitment, she transformed her vision into reality, establishing The Cecilia Kiogora Foundation as a beacon of hope and opportunity for countless individuals. Her spirit of service and compassion continues to inspire the foundation&rsquo;s work today.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center lg:order-last order-2">
            <div className="relative w-full max-w-md">
              <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-[1rem] rounded-bl-[1rem] overflow-hidden shadow-2xl">
                <Image
                  src="/cosmos 2.webp"
                  alt="Rugoji Cecilia Ncekei"
                  width={500}
                  height={600}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 md:p-8">
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-black mb-3 sm:mb-4">Family</h2>
              <p className="text-sm sm:text-base text-gray-800 mb-6">
                Cecilia was married to Kiogora, her loving husband and partner in life. Together they built a beautiful family and shared a deep commitment to serving their community. They were blessed with three wonderful children: Tim Kiogora, Mark Kiogora, and Gloria Kiogora, who continue to carry forward their parents&apos; legacy of service and compassion.
              </p>
              <div className="flex flex-col items-center">
                <div className="relative w-full max-w-lg">
                  <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-[1rem] rounded-bl-[1rem] overflow-hidden shadow-2xl">
                    <Image
                      src="/Kiogora and Cecilia.webp"
                      alt="The Kiogora Family - Norman and Cecilia Kiogora"
                      width={600}
                      height={400}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <p className="mt-4 text-lg font-semibold text-black">Norman and Cecilia</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 px-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-black text-center mb-8">Our Children</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="flex flex-col items-center">
              <div className="relative w-full aspect-square max-w-xs h-[300px]">
                <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-tl-[2rem] rounded-br-[2rem] rounded-tr-[1rem] rounded-bl-[1rem] overflow-hidden shadow-xl h-full">
                  <Image
                    src="/image-1.webp"
                    alt="Tim Kiogora"
                    width={300}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <p className="mt-4 text-lg font-semibold text-black">Tim Kiogora</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="relative w-full aspect-square max-w-xs h-[300px]">
                <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-tl-[2rem] rounded-br-[2rem] rounded-tr-[1rem] rounded-bl-[1rem] overflow-hidden shadow-xl h-full">
                  <Image
                    src="/image-2.webp"
                    alt="Mark Kiogora"
                    width={300}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <p className="mt-4 text-lg font-semibold text-black">Mark Kiogora</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="relative w-full aspect-square max-w-xs h-[300px]">
                <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-tl-[2rem] rounded-br-[2rem] rounded-tr-[1rem] rounded-bl-[1rem] overflow-hidden shadow-xl h-full">
                  <Image
                    src="/Gloria Kiogora.jpg"
                    alt="Gloria Kiogora"
                    width={300}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <p className="mt-4 text-lg font-semibold text-black">Gloria Kiogora</p>
            </div>
          </div>
        </div>

        <div className="mt-12 px-4">
          <div className="flex flex-col items-center">
            <div className="relative w-full max-w-2xl md:max-w-lg">
              <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-[1rem] rounded-bl-[1rem] overflow-hidden shadow-2xl">
                <Image
                  src="/Kiogora and Cecilia.webp"
                  alt="The Kiogora Family"
                  width={800}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <p className="mt-4 text-lg font-semibold text-black">Norman and Cecilia</p>
          </div>
        </div>

        <div className="mt-16 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 md:p-8">
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-black mb-3 sm:mb-4">Golden Girls</h2>
              <p className="text-sm sm:text-base text-gray-800">
                The Golden Girls initiative represents Cecilia&apos;s commitment to empowering women and girls in the community. Through mentorship, education, and support programs, she has created opportunities for countless women to achieve their dreams and become leaders in their own right.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
