'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import Lenis from '@studio-freight/lenis';

export default function Whatwedo() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis();

    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // Delay to ensure DOM is fully rendered
    setTimeout(() => {
      const cards = document.querySelectorAll(".sticky-cards .card");
      const totalCards = cards.length;
      const segmentSize = 1 / totalCards;

      cards.forEach((card, i) => {
        console.log('Setting card', i, card);
        gsap.set(card, {
          opacity: 1,
        });
      });
    }, 100);

    return () => {
      lenis.destroy();
    };
  }, []);
  return (
    <main ref={containerRef} className="relative w-full h-screen overflow-hidden" style={{ backgroundColor: '#EEE6D2' }}>
    <div className="container mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16 lg:py-20">
      <h1 className="text-2xl text-center sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-black mb-3 sm:mb-4 md:mb-6 lg:mb-8">
        What We Do
      </h1>
      <div className="max-w-4xl">
        <p className="text-sm sm:text-base md:text-lg lg:text-xl text-black mb-4 sm:mb-6">
          Discover our programs and initiatives.
        </p>
        <div className="sticky-cards relative mt-6 sm:mt-8" style={{ height: '500vh' }}>
          <div id="card-1" className="card rounded-lg shadow-lg p-4 sm:p-6 flex flex-col">
            <div className="col flex-grow">
              <p className="text-xs sm:text-sm text-gray-200 mb-2 uppercase">
                Providing educational opportunities and resources to underprivileged communities.
              </p>
              <h2 className="text-base sm:text-lg md:text-xl font-extrabold text-white uppercase">Education</h2>
            </div>
            <div className="col mt-auto">
              <Image 
                src="/image 1.jpeg" 
                alt="Education" 
                width={100} 
                height={100} 
                className="w-full h-16 sm:h-20 object-cover rounded-lg"
              />
            </div>
          </div>
          <div id="card-2" className="card rounded-lg shadow-lg p-4 sm:p-6 flex flex-col">
            <div className="col flex-grow">
              <p className="text-xs sm:text-sm text-gray-200 mb-2 uppercase">
                Ensuring access to quality healthcare services for communities in need.
              </p>
              <h2 className="text-base sm:text-lg md:text-xl font-extrabold text-white uppercase">Healthcare</h2>
            </div>
            <div className="col mt-auto">
              <Image 
                src="/image 2.jpeg" 
                alt="Healthcare" 
                width={100} 
                height={100} 
                className="w-full h-16 sm:h-20 object-cover rounded-lg"
              />
            </div>
          </div>
          <div id="card-3" className="card rounded-lg shadow-lg p-4 sm:p-6 flex flex-col">
            <div className="col flex-grow">
              <p className="text-xs sm:text-sm text-gray-200 mb-2 uppercase">
                Building sustainable communities through infrastructure and economic empowerment.
              </p>
              <h2 className="text-base sm:text-lg md:text-xl font-extrabold text-white uppercase">Community Development</h2>
            </div>
            <div className="col mt-auto">
              <Image 
                src="/image 3.jpeg" 
                alt="Community Development" 
                width={100} 
                height={100} 
                className="w-full h-16 sm:h-20 object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
    </main>
  );
}