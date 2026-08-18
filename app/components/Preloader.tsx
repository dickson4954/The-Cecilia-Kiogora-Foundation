'use client';

import { useState, useEffect } from 'react';
import gsap from 'gsap';

export default function Preloader() {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Disable scrolling when preloader is visible
    document.body.style.overflow = 'hidden';

    // Animate progress
    const duration = 2000;
    const interval = 50;
    const steps = duration / interval;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      setProgress((currentStep / steps) * 100);

      if (currentStep >= steps) {
        clearInterval(timer);
        hidePreloader();
      }
    }, interval);

    return () => {
      clearInterval(timer);
      document.body.style.overflow = 'auto';
    };
  }, []);

  const hidePreloader = () => {
    const tl = gsap.timeline();

    tl.to('.preloader-content', {
      opacity: 0,
      duration: 0.5,
      ease: 'power2.out'
    }).to('.preloader', {
      y: '-100%',
      duration: 0.8,
      ease: 'power4.inOut',
      onComplete: () => {
        setIsVisible(false);
        document.body.style.overflow = 'auto';
      }
    });
  };

  if (!isVisible) return null;

  return (
    <div className="preloader fixed top-0 left-0 w-full h-full z-[9999] bg-[#1a1a1a] flex items-center justify-center">
      <div className="preloader-content text-center">
        <h1 className="text-white text-3xl md:text-5xl lg:text-6xl font-bold mb-8">
          Cecilia Kiogora Foundation
        </h1>
        
        <div className="w-64 md:w-80 h-1 bg-white/20 rounded-full overflow-hidden">
          <div 
            className="h-full bg-white transition-all duration-50 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        <p className="text-white/60 text-sm md:text-base mt-4">
          Loading... {Math.round(progress)}%
        </p>
      </div>
    </div>
  );
}
