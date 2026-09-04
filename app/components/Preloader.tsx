'use client';

import { useState, useEffect } from 'react';
import gsap from 'gsap';

const numbers = [0, 10, 27, 40, 67, 98, 99];

export default function Preloader() {
  const [isVisible, setIsVisible] = useState(true);
  const [currentNumber, setCurrentNumber] = useState(0);

  useEffect(() => {
    // Disable scrolling when preloader is visible
    document.body.style.overflow = 'hidden';

    const hidePreloader = () => {
      const tl = gsap.timeline();

      tl.to('.preloader-content', {
        opacity: 0,
        duration: 1.0,
        ease: 'power2.out'
      }).to('.preloader', {
        y: '-100%',
        duration: 1.0,
        ease: 'power4.inOut',
        onComplete: () => {
          setIsVisible(false);
          document.body.style.overflow = 'auto';
        }
      });
    };

    // Animate through numbers
    let index = 0;
    const duration = 2000;
    const intervalTime = duration / numbers.length;

    const timer = setInterval(() => {
      if (index < numbers.length) {
        setCurrentNumber(numbers[index]);
        index++;
      } else {
        clearInterval(timer);
        hidePreloader();
      }
    }, intervalTime);

    return () => {
      clearInterval(timer);
      document.body.style.overflow = 'auto';
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className="preloader fixed top-0 left-0 w-full h-full z-[9999] bg-[#000000] flex items-center justify-center">
      <div className="preloader-content text-center">
        <h1 className="text-white text-3xl md:text-5xl lg:text-6xl font-bold mb-8">
          Cecilia Kiogora Foundation
        </h1>
        
        {/* Spinner */}
        <div className="w-12 h-12 md:w-16 md:h-16 border-4 border-white/20 border-t-white rounded-full animate-spin mx-auto mb-8"></div>
        
        {/* Number display */}
        <p className="text-white text-4xl md:text-5xl lg:text-6xl font-bold">
          {currentNumber}
        </p>
      </div>
    </div>
  );
}
