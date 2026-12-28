
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';

const services = [
  {
    id: 1,
    title: 'EDUCATION',
    eyebrow: 'Opening doors through knowledge',
    description:
      "Our Commitment: Continuing Cecilia's passion for empowering others through knowledge.\n\nFocus Areas: Providing educational support, school fees, and resources to help students unlock their full potential and build a brighter future.",
    quote: 'Every child needs an opportunity in life.',
    gallery: [
      'https://cdn.sanity.io/images/0qihjmlq/production/a3c5de6a83f82e405ff353f562e19154bb06e4b6-362x363.avif',
      'https://cdn.sanity.io/images/0qihjmlq/production/34b583839833532b696cf40b9d909cb72bd7c1f2-362x363.avif',
      'https://cdn.sanity.io/images/0qihjmlq/production/7063fa2676befaeb16509b483699c5f3427f4f86-362x363.avif',
      'https://cdn.sanity.io/images/0qihjmlq/production/fabda2f1e72838c9727f67efc3ecdd7bde6205be-362x362.avif',
      'https://cdn.sanity.io/images/0qihjmlq/production/67e99dd5b2e482aa8ad408248813e4f4795bce72-362x362.avif',
    ],
  },
  {
    id: 2,
    title: 'HELPING THE LESS FORTUNATE',
    eyebrow: 'Extending kindness where it matters',
    description:
      'Our Commitment: Living out a genuine, hands-on spirit of generosity.\n\nFocus Areas: Extending a helping hand to those in greatest need—providing essential provisions, clothing, and vital resources to uplift vulnerable members of the community.',
    quote: 'Giving hope to those who need it most.',
    gallery: [
      'https://cdn.sanity.io/images/0qihjmlq/production/f327a6c689813a98642e78f09dadcc921b1c4c7f-241x181.avif',
      'https://cdn.sanity.io/images/0qihjmlq/production/c7708f658ea134a5d6d01cd89bca9d5d5b7c6e80-482x362.avif',
      'https://cdn.sanity.io/images/0qihjmlq/production/b18282752ef0eadb1270bbbdc5cbb54d58bfdbb9-482x362.avif',
      'https://cdn.sanity.io/images/0qihjmlq/production/ae9471a4ff1395853a46b5d23bf34bba82535abf-482x362.avif',
      'https://cdn.sanity.io/images/0qihjmlq/production/427e2967d6055437c54e02e774aa39435eb144fc-482x362.avif',
    ],
  },
  {
    id: 3,
    title: 'MINISTRY & SPIRITUAL GROWTH',
    eyebrow: 'Faith, fellowship and belonging',
    description:
      "Our Commitment: Honouring Cecilia's deeply rooted faith, cherished friendships and bond with the elderly women of the church (the Golden Girls of MCK Church).\n\nFocus Areas: Supporting spiritual development, community faith programmes, and fellowship that brings people together in love and service.",
    quote: 'Faith that strengthens our community.',
    gallery: [
      'https://cdn.sanity.io/images/0qihjmlq/production/0d307ae56d80fa02547e33f73d903785b415aea9-482x362.avif',
      'https://cdn.sanity.io/images/0qihjmlq/production/94a212112d646b7f56954f0f4c09264f36766ee1-482x362.avif',
      'https://cdn.sanity.io/images/0qihjmlq/production/d8cfdc1021b07d7b22f583de0dd6f0e5e5eca9e6-482x362.avif',
      'https://cdn.sanity.io/images/0qihjmlq/production/35a5bafb64ce29ae66164801cb9c599a4aa186ee-482x362.avif',
      'https://cdn.sanity.io/images/0qihjmlq/production/5a1778208c02bcdfe61e1fe9d488ff889e1d0145-482x362.avif',
    ],
  },
  {
    id: 4,
    title: 'CARE FOR THE SICK',
    eyebrow: 'Compassion through difficult moments',
    description:
      'Our Commitment: Bringing comfort, compassion, and practical assistance to those facing health challenges.\n\nFocus Areas: Offering support, care, and relief to sick individuals and their families during times of physical vulnerability.',
    quote: 'Compassion in times of need.',
    gallery: [
      'https://cdn.sanity.io/images/0qihjmlq/production/bf04c642e6748abacc90bcb75af70bbbeff47cc2-482x362.avif',
    ],
  },
];

export default function Whatwedo() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const volunteerButtonRef = useRef<HTMLAnchorElement>(null);

  const currentService = services[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % services.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + services.length) % services.length);
  };

  useEffect(() => {
    const button = volunteerButtonRef.current;
    if (!button) return;

    const handleMouseEnter = () => {
      gsap.killTweensOf(button);
      gsap.to(button, {
        y: -4,
        duration: 0.3,
        ease: 'power2.out',
      });
    };

    const handleMouseLeave = () => {
      gsap.killTweensOf(button);
      gsap.to(button, {
        y: 0,
        duration: 0.3,
        ease: 'power2.out',
      });
    };

    button.addEventListener('mouseenter', handleMouseEnter);
    button.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      button.removeEventListener('mouseenter', handleMouseEnter);
      button.removeEventListener('mouseleave', handleMouseLeave);
      gsap.killTweensOf(button);
    };
  }, []);

  return (
    <section
      id="services"
      className="services relative overflow-hidden bg-[#F7F4EC] pb-20 pt-36 sm:pb-24 sm:pt-40 lg:pb-28 lg:pt-44"
    >
      <div className="pointer-events-none absolute -right-32 top-48 h-80 w-80 rounded-full bg-[#D2AD70]/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-20 h-80 w-80 rounded-full bg-[#183C32]/[0.05] blur-3xl" />

      <div className="container relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section introduction */}
        <div className="mx-auto mb-12 max-w-4xl text-center md:mb-16">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#B18B55]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#927342] sm:text-xs">
              Our purpose in action
            </span>
            <span className="h-px w-10 bg-[#B18B55]" />
          </div>

          <h2 className="font-serif text-4xl font-medium leading-[1.1] tracking-tight text-[#183C32] sm:text-5xl md:text-6xl lg:text-7xl">
            What we do
            <span className="text-[#B18B55]">.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-[#555D55] sm:text-lg sm:leading-9">
            The foundation is built upon the life, values, and enduring legacy
            of Cecilia — a woman whose boundless kindness, humility, and heart
            for others touched countless lives.
          </p>

          <p className="mx-auto mt-3 max-w-3xl text-sm leading-7 text-[#74786F] sm:text-base">
            Carrying forward her spirit of putting others first and acting as a
            mother to all, our mission is anchored by four foundational pillars.
          </p>
        </div>

        {/* Pillar navigation */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-[#183C32]/15 pb-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#183C32]">
              Our pillars
            </span>
            <span className="h-px w-8 bg-[#B18B55]" />
          </div>

          <span className="text-xs tracking-widest text-[#85877F]">
            {String(currentIndex + 1).padStart(2, '0')} /{' '}
            {String(services.length).padStart(2, '0')}
          </span>
        </div>

        {/* Active pillar */}
        <div
          key={currentService.id}
          className="relative overflow-hidden rounded-2xl bg-[#183C32] shadow-[0_24px_70px_rgba(24,60,50,0.13)]"
        >
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/[0.07]" />
          <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border border-white/[0.07]" />

          <div className="relative grid lg:grid-cols-[1.05fr_0.95fr]">
            {/* Text content */}
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:p-12 xl:p-14">
              <div>
                <div className="mb-8 flex items-center gap-4">
                  <span className="font-serif text-5xl font-light text-[#D2AD70] sm:text-6xl">
                    {String(currentService.id).padStart(2, '0')}
                  </span>
                  <span className="h-px w-12 bg-[#D2AD70]/70" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D2AD70] sm:text-xs">
                    Foundation pillar
                  </span>
                </div>

                <p className="mb-3 text-xs uppercase tracking-[0.18em] text-white/55">
                  {currentService.eyebrow}
                </p>

                <h3 className="max-w-xl font-serif text-3xl font-medium leading-tight text-[#F8F4E8] sm:text-4xl lg:text-5xl">
                  {currentService.title}
                </h3>

                <div className="mb-8 mt-6 h-px w-16 bg-[#D2AD70]" />

                <div className="space-y-5 text-sm leading-8 text-white/75 sm:text-base">
                  {currentService.description.split('\n\n').map((paragraph, index) => {
                    const [label, ...rest] = paragraph.split(':');

                    return (
                      <p key={index}>
                        <span className="font-semibold text-[#E0C28F]">
                          {label}:
                        </span>
                        {rest.join(':')}
                      </p>
                    );
                  })}
                </div>
              </div>

              <blockquote className="mt-10 border-l-2 border-[#D2AD70] py-1 pl-5">
                <p className="font-serif text-xl italic leading-relaxed text-[#F8F4E8] sm:text-2xl">
                  “{currentService.quote}”
                </p>
              </blockquote>
            </div>

            {/* Photography gallery */}
            <div className="flex flex-col justify-center bg-[#21483B] p-5 sm:p-8 lg:p-10">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D2AD70]">
                  Our work in the community
                </span>
                <span className="text-xs text-white/45">
                  {String(currentService.gallery.length).padStart(2, '0')} images
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {currentService.gallery.map((img, index) => (
                  <div
                    key={img}
                    className={`group relative overflow-hidden rounded-xl bg-[#183C32] ${
                      currentService.gallery.length === 1
                        ? 'col-span-2 aspect-[4/3]'
                        : index === 0 && currentService.gallery.length > 2
                          ? 'row-span-2 aspect-[3/4]'
                          : 'aspect-[4/3]'
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${currentService.title.toLowerCase()} community work ${index + 1}`}
                      fill
                      sizes="(max-width: 768px) 45vw, 320px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#10271F]/25 to-transparent" />
                  </div>
                ))}
              </div>

              <p className="mt-5 text-xs leading-6 text-white/50">
                Creating meaningful change through compassion, commitment and
                community.
              </p>
            </div>
          </div>
        </div>

        {/* Navigation controls */}
        <div className="mt-7 flex flex-col items-center justify-between gap-5 sm:flex-row">
          <div className="flex items-center gap-2">
            {services.map((service, index) => (
              <button
                key={service.id}
                type="button"
                onClick={() => setCurrentIndex(index)}
                aria-label={`View ${service.title}`}
                aria-current={currentIndex === index ? 'step' : undefined}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  currentIndex === index
                    ? 'w-10 bg-[#183C32]'
                    : 'w-4 bg-[#183C32]/20 hover:bg-[#B18B55]'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous pillar"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#183C32]/20 text-[#183C32] transition-all duration-300 hover:border-[#183C32] hover:bg-[#183C32] hover:text-white"
            >
              <svg
                aria-hidden="true"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.7}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next pillar"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[#183C32] text-[#F8F4E8] transition-all duration-300 hover:bg-[#B18B55] hover:text-white"
            >
              <svg
                aria-hidden="true"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.7}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Volunteer invitation */}
        <div className="relative mt-20 overflow-hidden rounded-2xl border border-[#D2AD70]/35 bg-[#EEE9DC] px-6 py-12 text-center sm:px-10 sm:py-16">
          <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full border border-[#B18B55]/20" />
          <div className="pointer-events-none absolute -bottom-20 -left-10 h-48 w-48 rounded-full border border-[#B18B55]/20" />

          <div className="relative mx-auto max-w-2xl">
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#927342]">
              Be part of the impact
            </span>

            <h3 className="mt-4 font-serif text-3xl font-medium leading-tight text-[#183C32] sm:text-4xl md:text-5xl">
              Inspired by what we do for the community?
            </h3>

            <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#62665E] sm:text-base">
              Help us carry Cecilia’s legacy forward. Your time, compassion and
              contribution can make a meaningful difference in someone’s life.
            </p>

            <div className="mt-8">
              <Link
                ref={volunteerButtonRef}
                href="/volunteer"
                className="inline-flex items-center gap-3 rounded-full bg-[#183C32] px-7 py-4 text-sm font-medium text-[#F8F4E8] shadow-lg shadow-[#183C32]/10 transition-colors duration-300 hover:bg-[#B18B55]"
              >
                Become a Volunteer
                <svg
                  aria-hidden="true"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                    d="M5 12h14m-7-7l7 7-7 7"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
