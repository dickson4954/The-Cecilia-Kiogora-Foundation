'use client';

import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import CustomEase from 'gsap/CustomEase';

gsap.registerPlugin(CustomEase);
CustomEase.create('hop', '0.9, 0, 0.1, 1');

export default function Preloader() {
  const [counter, setCounter] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const preloaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    console.log('Preloader mounted, isVisible:', isVisible);
  }, [isVisible]);

  useEffect(() => {
    // Disable scrolling when preloader is visible
    if (isVisible) {
      document.body.style.overflow = 'hidden';

      const sequence = [0, 27, 50, 75, 98, 99];
      let currentIndex = 0;

      console.log('Starting counter animation');
      
      const interval = setInterval(() => {
        console.log('Counter index:', currentIndex, 'Value:', sequence[currentIndex]);
        if (currentIndex < sequence.length) {
          setCounter(sequence[currentIndex]);
          currentIndex++;
        } else {
          console.log('Counter animation complete');
          clearInterval(interval);
          // Start GSAP animations after counter completes
          startAnimations();
        }
      }, 800);

      return () => {
        clearInterval(interval);
        document.body.style.overflow = 'auto';
      };
    } else {
      document.body.style.overflow = 'auto';
    }
  }, []);

  const startAnimations = () => {
    const tl = gsap.timeline({
      delay: 0.3,
      defaults: {
        ease: 'hop',
      },
    });

    const counts = document.querySelectorAll('.count');

    counts.forEach((count, index) => {
      const digits = Array.from(count.querySelectorAll(".digit h1"));

      if (digits.length > 0) {
        tl.to(digits, {
          y: "0%",
          duration: 1,
          stagger: 0.075,
        }, index * 1);

        if (index < counts.length) {
          tl.to(
            digits,
            {
              y: "-100%",
              duration: 1,
              stagger: 0.075,
            },
            index * 1 + 1
          );
        }
      }
    });

    // Hide spinner and counter after counter animation
    const spinner = document.querySelector('.spinner');
    const countDigits = document.querySelector('.count-digits');
    
    if (spinner) {
      tl.to(spinner, {
        opacity: 0,
        duration: 0.3
      });
    }
    
    if (countDigits) {
      tl.to(countDigits, {
        opacity: 0,
        duration: 0.3
      }, "<");
    }

    // Show logo words after counter is done
    const words = document.querySelectorAll('.word');
    if (words.length > 0) {
      tl.to(
        words,
        {
          opacity: 1,
          duration: 0.5,
        },
        "+=0.5" // Add delay after counter completes
      );

      const wordH1s = document.querySelectorAll('.word h1');
      if (wordH1s.length > 0) {
        tl.to(
          wordH1s,
          {
            y: "0%",
            duration: 1,
          },
          "<"
        );
      }
    }

    const divider = document.querySelector('.divider');
    if (divider) {
      tl.to(divider, {
        scaleY: "100%",
        duration: 1,
        onComplete: () => {
          gsap.to(divider, {
            opacity: 0,
            duration: 0.4,
            delay: 0.3
          });
        }
      });
    }

    const word1 = document.querySelector('#word-1 h1');
    const word2 = document.querySelector('#word-2 h1');
    
    if (word1 && word2) {
      tl.to(word1, {
        y: "100%",
        duration: 1,
        delay: 0.3
      });
      
      tl.to(word2, {
        y: "-100%",
        duration: 1
      }, "<");
    }

    const blocks = document.querySelectorAll('.block');
    if (blocks.length > 0) {
      tl.to(blocks, {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
        duration: 1,
        stagger: 0.1,
        delay: 0.75,
        onStart: () => {
          const heroImg = document.querySelector('.hero-img');
          if (heroImg) {
            gsap.to(heroImg, {
              scale: 1,
              duration: 2,
              ease: "hop"
            });
          }
          // Hide preloader after block animation and enable scrolling
          setTimeout(() => {
            setIsVisible(false);
            document.body.style.overflow = 'auto';
          }, 2000);
        }
      });
    } else {
      // If no blocks found, just hide preloader after delay
      setTimeout(() => setIsVisible(false), 2000);
    }
  };

  if (!isVisible) return null;

  return (
    <div className="loader fixed top-0 left-0 w-full h-full overflow-hidden z-[9999]">
      <div className="overlay absolute top-0 w-full h-full flex">
        <div className="block w-full h-full bg-black"></div>
        <div className="block w-full h-full bg-black"></div>
      </div>

      <div className="intro-logo absolute top-[40%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex gap-1 mb-8">
        <div className="word relative left-2 pr-1 word-1 opacity-0" id="word-1" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)' }}>
          <h1 className="text-white text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl"><span>Cecilia Kiogora</span></h1>
        </div>

        <div className="word word-2 opacity-0 mb-12" id="word-2" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)' }}>
          <h1 className="text-white text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl">Foundation</h1>
        </div>
      </div>
      <div className="divider absolute top-0 left-1/2 transform -translate-x-1/2 origin-top w-px bg-white h-full z-[3]" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)' }}>
        </div>

        <div className="spinner-container absolute bottom-[10%] left-1/2 transform -translate-x-1/2">
            <div className="spinner w-[50px] h-[50px] border-[1.4px] border-white border-t-[1.4px] border-t-white/20 rounded-full" style={{ animation: 'spin 1s linear infinite' }}></div>
        </div>

         <div className="counter count-digits absolute top-[30%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[10]">
            <div className="count">
                <h1 className="digit flex-1 pt-4 font-jost text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-white text-center" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)', fontWeight: 500 }}>{counter.toString().padStart(2, '0')}</h1>
                </div>
         </div>

    </div>
  );
}
