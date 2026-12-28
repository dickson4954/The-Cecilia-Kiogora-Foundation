'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';

interface Tile {
  id: number;
  title: string;
  href: string;
  image: string;
  number: string;
}

const tiles: Tile[] = [
  {
    id: 0,
    number: '01',
    title: 'Meet our team',
    href: '/ourteam',
    image: '/Meet our team mobile.webp',
  },
  {
    id: 1,
    number: '02',
    title: 'Media',
    href: '/media',
    image: '/image-2.webp',
  },
  {
    id: 2,
    number: '03',
    title: 'What We Do',
    href: '/whatwedo',
    image: '/What we do mobile.webp',
  },
  {
    id: 3,
    number: '04',
    title: 'Making a Difference',
    href: '/media',
    image: '/Making a difference.webp',
  },
  {
    id: 4,
    number: '05',
    title: 'Apply for Support',
    href: '/foundation/apply-for-support',
    image: '/image-2.webp',
  },
  {
    id: 5,
    number: '06',
    title: 'Become a Partner',
    href: '/partners',
    image: '/Partners.webp',
  },
  {
    id: 6,
    number: '07',
    title: 'Become a Volunteer',
    href: '/volunteer',
    image: '/Volunteer.webp',
  },
];

const AUTO_SLIDE_INTERVAL = 60_000;
const INTERACTION_PAUSE = 5_000;

function ArrowIcon({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      aria-hidden="true"
    >
      {direction === 'left' ? (
        <path
          d="M15 19l-7-7 7-7"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M9 5l7 7-7 7"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

export default function FoundationSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const interactionTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  const checkScrollButtons = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    setCanScrollLeft(container.scrollLeft > 5);
    setCanScrollRight(
      container.scrollLeft + container.clientWidth <
        container.scrollWidth - 5
    );
  }, []);

  const pauseTemporarily = useCallback(() => {
    setIsPaused(true);

    if (interactionTimeoutRef.current) {
      clearTimeout(interactionTimeoutRef.current);
    }

    interactionTimeoutRef.current = setTimeout(() => {
      setIsPaused(false);
    }, INTERACTION_PAUSE);
  }, []);

  const moveCarousel = useCallback(
    (direction: 'left' | 'right') => {
      const container = scrollContainerRef.current;
      if (!container) return;

      pauseTemporarily();

      const firstCard = container.querySelector<HTMLElement>(
        '[data-foundation-card]'
      );

      if (!firstCard) return;

      const cardWidth = firstCard.getBoundingClientRect().width;
      const gap = 24;

      const maximumScroll =
        container.scrollWidth - container.clientWidth;

      if (direction === 'right' && container.scrollLeft >= maximumScroll - 5) {
        container.scrollTo({ left: 0, behavior: 'smooth' });
        return;
      }

      if (direction === 'left' && container.scrollLeft <= 5) {
        container.scrollTo({
          left: maximumScroll,
          behavior: 'smooth',
        });
        return;
      }

      container.scrollBy({
        left: direction === 'right' ? cardWidth + gap : -(cardWidth + gap),
        behavior: 'smooth',
      });
    },
    [pauseTemporarily]
  );

  // Mobile autoplay: advance one complete tile every minute.
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const autoSlide = () => {
      if (
        window.innerWidth >= 768 ||
        document.visibilityState !== 'visible' ||
        isPaused
      ) {
        return;
      }

      const cards = Array.from(
        container.querySelectorAll<HTMLElement>('[data-foundation-card]')
      );

      if (cards.length < 2) return;

      const containerRect = container.getBoundingClientRect();

      const nextCard = cards.find((card) => {
        const cardRect = card.getBoundingClientRect();
        return cardRect.left > containerRect.left + 12;
      });

      if (nextCard) {
        const cardRect = nextCard.getBoundingClientRect();

        container.scrollTo({
          left:
            container.scrollLeft +
            cardRect.left -
            containerRect.left,
          behavior: 'smooth',
        });
      } else {
        container.scrollTo({
          left: 0,
          behavior: 'smooth',
        });
      }
    };

    const timer = window.setInterval(autoSlide, AUTO_SLIDE_INTERVAL);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  useEffect(() => {
    checkScrollButtons();

    const container = scrollContainerRef.current;
    if (!container) return;

    container.addEventListener('scroll', checkScrollButtons, {
      passive: true,
    });

    window.addEventListener('resize', checkScrollButtons);

    return () => {
      container.removeEventListener('scroll', checkScrollButtons);
      window.removeEventListener('resize', checkScrollButtons);
    };
  }, [checkScrollButtons]);

  useEffect(() => {
    return () => {
      if (interactionTimeoutRef.current) {
        clearTimeout(interactionTimeoutRef.current);
      }
    };
  }, []);

  return (
    <section
      className="relative z-10 overflow-hidden bg-[#F7F4EC] py-20 text-[#183C32] sm:py-24 lg:py-32"
      aria-label="Cecilia Kiogora Foundation"
    >
      <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full border border-[#D2AD70]/20" />
      <div className="pointer-events-none absolute -right-20 top-24 h-56 w-56 rounded-full border border-[#D2AD70]/20" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
        <div className="mb-12 flex flex-col justify-between gap-8 md:mb-16 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <span className="mb-5 inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.28em] text-[#A88957] sm:text-xs">
              <span className="h-px w-8 bg-[#A88957]" />
              EXPLORE OUR FOUNDATION
            </span>

            <h2 className="font-serif text-4xl leading-[1.12] tracking-tight sm:text-5xl lg:text-7xl">
              A mission built
              <br />
              <span className="italic text-[#A88957]">
                around people.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-7 text-[#183C32]/70 sm:text-base">
              Discover the people, programmes and opportunities that bring
              the Cecilia Kiogora Foundation mission to life.
            </p>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <span className="mr-3 text-[10px] uppercase tracking-[0.2em] text-[#183C32]/50">
              Explore
            </span>

            <button
              type="button"
              onClick={() => moveCarousel('left')}
              disabled={!canScrollLeft}
              aria-label="Previous foundation section"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#183C32]/20 transition-all duration-300 hover:border-[#A88957] hover:text-[#A88957] disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ArrowIcon direction="left" />
            </button>

            <button
              type="button"
              onClick={() => moveCarousel('right')}
              disabled={!canScrollRight}
              aria-label="Next foundation section"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#183C32]/20 transition-all duration-300 hover:border-[#A88957] hover:text-[#A88957] disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ArrowIcon direction="right" />
            </button>
          </div>
        </div>

        <div className="relative">
          <div
            ref={scrollContainerRef}
            onPointerDown={pauseTemporarily}
            onPointerUp={pauseTemporarily}
            onPointerCancel={pauseTemporarily}
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-1 pb-7 scroll-smooth md:gap-7 lg:gap-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            role="region"
            aria-label="Explore foundation sections"
            tabIndex={0}
          >
            {tiles.map((tile) => (
              <article
                key={tile.id}
                data-foundation-card
                className="w-[82%] flex-none snap-start sm:w-[340px] lg:w-[360px]"
              >
                <a
                  href={tile.href}
                  className="group block h-full"
                  aria-label={tile.title}
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#E9E3D6]">
                    <Image
                      src={tile.image}
                      alt={tile.title}
                      fill
                      sizes="(max-width: 640px) 82vw, (max-width: 1024px) 340px, 360px"
                      quality={80}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#101D18]/55 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

                    <span className="absolute left-5 top-5 border border-white/50 bg-[#F7F4EC]/15 px-3 py-2 text-[10px] tracking-[0.2em] text-white backdrop-blur-sm">
                      {tile.number}
                    </span>

                    <span className="absolute bottom-5 left-5 right-5 font-serif text-2xl leading-tight text-white sm:text-3xl">
                      {tile.title}
                    </span>

                    <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/60 text-white transition-all duration-300 group-hover:border-[#D2AD70] group-hover:bg-[#D2AD70] group-hover:text-[#183C32]">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        className="h-5 w-5"
                        aria-hidden="true"
                      >
                        <path
                          d="M5 12h14m0 0-6-6m6 6-6 6"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-b border-[#183C32]/20 py-5">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.17em] text-[#183C32]/75 transition-colors duration-300 group-hover:text-[#A88957]">
                      {tile.title}
                    </span>

                    <span className="text-xs tracking-widest text-[#A88957]">
                      EXPLORE
                    </span>
                  </div>
                </a>
              </article>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between md:hidden">
            <p className="text-[9px] uppercase tracking-[0.18em] text-[#183C32]/50">
              Swipe to discover
            </p>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => moveCarousel('left')}
                disabled={!canScrollLeft}
                aria-label="Previous foundation section"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#183C32]/20 transition-colors hover:border-[#A88957] hover:text-[#A88957] disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ArrowIcon direction="left" />
              </button>

              <button
                type="button"
                onClick={() => moveCarousel('right')}
                disabled={!canScrollRight}
                aria-label="Next foundation section"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#183C32]/20 transition-colors hover:border-[#A88957] hover:text-[#A88957] disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ArrowIcon direction="right" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 flex items-center gap-5 border-t border-[#183C32]/15 pt-7 sm:mt-16">
          <span className="h-px w-10 bg-[#A88957]" />
          <p className="font-serif text-sm italic text-[#183C32]/65 sm:text-base">
            Together, we create opportunities and change lives.
          </p>
        </div>
      </div>
    </section>
  );
}
