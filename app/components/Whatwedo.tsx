'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import PageHero from './PageHero';

export default function Whatwedo() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const volunteerButtonRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const button = volunteerButtonRef.current;
    if (!button) return;

    const handleMouseEnter = () => {
      gsap.to(button, {
        y: -5,
        duration: 0.3,
        ease: "power1.inOut",
        yoyo: true,
        repeat: 1
      });
    };

    const handleMouseLeave = () => {
      gsap.to(button, {
        y: 0,
        duration: 0.3,
        ease: "power1.inOut"
      });
    };

    button.addEventListener('mouseenter', handleMouseEnter);
    button.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      button.removeEventListener('mouseenter', handleMouseEnter);
      button.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const services = [
    {
      id: 1,
      bgColor: '#6C8293',
      title: 'EDUCATION',
      description: 'Our Commitment: Continuing Cecilia\'s passion for empowering others through knowledge.\n\nFocus Areas: Providing educational support, school fees, and resources to help students unlock their full potential and build a brighter future.',
      quote: 'Every Child needs an opportunity in life',
      author: null,
      gallery: [
        'https://cdn.sanity.io/images/0qihjmlq/production/a3c5de6a83f82e405ff353f562e19154bb06e4b6-362x363.avif',
        'https://cdn.sanity.io/images/0qihjmlq/production/34b583839833532b696cf40b9d909cb72bd7c1f2-362x363.avif',
        'https://cdn.sanity.io/images/0qihjmlq/production/7063fa2676befaeb16509b483699c5f3427f4f86-362x363.avif',
        'https://cdn.sanity.io/images/0qihjmlq/production/fabda2f1e72838c9727f67efc3ecdd7bde6205be-362x362.avif',
        'https://cdn.sanity.io/images/0qihjmlq/production/67e99dd5b2e482aa8ad408248813e4f4795bce72-362x362.avif'
      ]
    },
    {
      id: 2,
      bgColor: '#A3B899',
      title: 'HELPING THE LESS FORTUNATE',
      description: 'Our Commitment: Living out a genuine, hands-on spirit of generosity.\n\nFocus Areas: Extending a helping hand to those in greatest need—providing essential provisions, clothing, and vital resources to uplift vulnerable members of the community.',
      quote: 'Giving hope to those who need it most',
      author: null,
      gallery: [
        'https://cdn.sanity.io/images/0qihjmlq/production/f327a6c689813a98642e78f09dadcc921b1c4c7f-241x181.avif',
        'https://cdn.sanity.io/images/0qihjmlq/production/c7708f658ea134a5d6d01cd89bca9d5d5b7c6e80-482x362.avif',
        'https://cdn.sanity.io/images/0qihjmlq/production/b18282752ef0eadb1270bbbdc5cbb54d58bfdbb9-482x362.avif',
        'https://cdn.sanity.io/images/0qihjmlq/production/ae9471a4ff1395853a46b5d23bf34bba82535abf-482x362.avif',
        'https://cdn.sanity.io/images/0qihjmlq/production/427e2967d6055437c54e02e774aa39435eb144fc-482x362.avif'
      ]
    },
    {
      id: 3,
      bgColor: '#DA9B38',
      title: 'MINISTRY & SPIRITUAL GROWTH',
      description: 'Our Commitment: Honoring a deeply rooted faith and honoring her cherished friendships and bond with the elderly women of the church (the Golden Girls of MCK Church).\n\nFocus Areas: Supporting spiritual development, community faith programs, and fellowship that brings people together in love and service.',
      quote: 'Faith that strengthens our community',
      author: null,
      gallery: [
        'https://cdn.sanity.io/images/0qihjmlq/production/0d307ae56d80fa02547e33f73d903785b415aea9-482x362.avif',
        'https://cdn.sanity.io/images/0qihjmlq/production/94a212112d646b7f56954f0f4c09264f36766ee1-482x362.avif',
        'https://cdn.sanity.io/images/0qihjmlq/production/d8cfdc1021b07d7b22f583de0dd6f0e5e5eca9e6-482x362.avif',
        'https://cdn.sanity.io/images/0qihjmlq/production/35a5bafb64ce29ae66164801cb9c599a4aa186ee-482x362.avif',
        'https://cdn.sanity.io/images/0qihjmlq/production/5a1778208c02bcdfe61e1fe9d488ff889e1d0145-482x362.avif'
      ]
    },
    {
      id: 4,
      bgColor: '#2C3E4C',
      title: 'CARE FOR THE SICK',
      description: 'Our Commitment: Bringing comfort, compassion, and practical assistance to those facing health challenges.\n\nFocus Areas: Offering support, care, and relief to sick individuals and their families during times of physical vulnerability.',
      quote: 'Compassion in times of need',
      author: null,
      gallery: [
        'https://cdn.sanity.io/images/0qihjmlq/production/bf04c642e6748abacc90bcb75af70bbbeff47cc2-482x362.avif'
      ]
    }
  ];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % services.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + services.length) % services.length);
  };

  return (
    <section id="services" className="services u-section py-20 min-h-screen" style={{ backgroundColor: '#F8F4E8' }}>
      <PageHero
        title="What We Do"
        subtitle="Discover how we're making a difference in communities through education, support, and spiritual growth."
        image="/What we do mobile.png"
        mobileImage="/What we do mobile.png"
      />
      <div className="container mx-auto px-4">
        <div className="headline mb-12">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black text-center">
            What we do
          </h2>
          <div className="mt-8 max-w-4xl mx-auto">
            
            <p className="text-lg md:text-xl text-black text-center leading-relaxed">
              The foundation is built upon the life, values, and enduring legacy of Cecilia. <span> A woman whose boundless kindness, humility, and heart for others touched countless lives. To carry forward her spirit of putting others first and acting as a mother to all, our mission is anchored by four foundational pillars:</span>
            </p>
          </div>
        </div>

        <div className="c-tiles-stack relative">
          <div className="tiles_stack_wrapper relative">
            <div className="grid grid-cols-1 gap-6">
              {services.map((service, index) => (
                <div 
                  key={service.id} 
                  className={`md:w-[80%] lg:w-[70%] mx-auto transition-opacity duration-300 ${
                    index !== currentIndex ? 'md:hidden' : ''
                  }`}
                >
                  <div
                    className="service-card rounded-lg p-6 md:p-8 min-h-[400px] md:min-h-[280px] overflow-hidden"
                    style={{ backgroundColor: service.bgColor }}
                  >
                    <a href="/works" className="service-card-link absolute inset-0 z-10"></a>
                    
                    <div className="service-card-title relative z-20">
                      <div className="service-card-count text-lg mb-4 opacity-70">
                        ({String(service.id).padStart(2, '0')})
                      </div>
                      <h3 className="service_card_title text-2xl md:text-4xl font-bold text-white mb-4">
                        {service.title}
                      </h3>
                      <div className="service-card-desc text-white/90 text-sm md:text-lg leading-relaxed">
                        {service.description.split('\n').map((line, lineIndex) => (
                          <p key={lineIndex} className={lineIndex > 0 ? 'mt-3' : ''}>
                            {line.startsWith('Our Commitment:') ? (
                              <>
                                <span className="font-bold">Our Commitment:</span>
                                {line.substring('Our Commitment:'.length)}
                              </>
                            ) : line.startsWith('Focus Areas:') ? (
                              <>
                                <span className="font-bold">Focus Areas:</span>
                                {line.substring('Focus Areas:'.length)}
                              </>
                            ) : (
                              line
                            )}
                          </p>
                        ))}
                      </div>
                    </div>

                    <div className="service-card-content relative z-20 mt-6">
                      {service.quote && (
                        <div className="service-card-quote mb-6">
                          <blockquote className="text-xl text-[#0B5A36] mb-4">
                            {service.quote}
                          </blockquote>
                        </div>
                      )}

                      {service.gallery && service.gallery.length > 0 && (
                        <div className="service-gallery-wrapper">
                          <div className="service-gallery flex flex-row gap-2 overflow-x-auto">
                            {service.gallery.map((img, imgIndex) => (
                              <div
                                key={imgIndex}
                                className="service-gallery-item rounded-lg overflow-hidden aspect-video h-16 md:h-20 flex-shrink-0"
                              >
                                <Image
                                  src={img}
                                  alt={`Gallery ${imgIndex + 1}`}
                                  width={200}
                                  height={150}
                                  className="service-card-img w-full h-full object-cover"
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Buttons - Desktop Only */}
            <div className="hidden md:flex justify-center gap-4 mt-8">
              <button
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                  currentIndex === 0 
                    ? 'opacity-40 cursor-not-allowed' 
                    : 'hover:scale-110'
                }`}
                style={{ 
                  backgroundColor: 'var(--color-black)',
                  color: 'var(--color-dark-green)'
                }}
                aria-label="Previous service"
                type="button"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <button
                onClick={handleNext}
                className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                style={{ 
                  backgroundColor: 'var(--color-black)',
                  color: 'var(--color-dark-green)'
                }}
                aria-label="Next service"
                type="button"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Inspired Card */}
        <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8 md:p-10 max-w-4xl mx-auto mt-12">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black text-center mb-4">
            Inspired by what we do for the community
          </h3>
          <div className="flex justify-center mt-6">
            <Link
              ref={volunteerButtonRef}
              href="/volunteer"
              className="flex items-center gap-2 bg-black text-white px-4 py-2 sm:px-5 sm:py-2.5 rounded-lg font-medium hover:bg-gray-800 transition-colors text-sm sm:text-base"
            >
              Become a Volunteer
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}