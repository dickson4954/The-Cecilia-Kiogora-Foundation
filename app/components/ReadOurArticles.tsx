'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

const AUTO_SLIDE_INTERVAL = 60_000;
const INTERACTION_PAUSE = 5_000;

interface Article {
  number: string;
  category: string;
  title: string;
  location: string;
  description: string;
  image: string;
  href: string;
}

const articles: Article[] = [
  {
    number: '01',
    category: 'HEALTH & WELLNESS',
    title: 'Cancer Care in Kenya',
    location: 'Nairobi, Kenya',
    description:
      'Cancer continues to affect thousands of families across Kenya. We believe in creating awareness, encouraging early detection and supporting communities affected by cancer.',
    image: '/Cancer call.webp',
    href: '/cancer-care',
  },
  {
    number: '02',
    category: 'COMMUNITY',
    title: 'Community Outreach Program',
    location: 'Nairobi, Kenya',
    description:
      'Building stronger communities through compassion, meaningful engagement and initiatives that respond to the needs of those who need support most.',
    image: '/image.webp',
    href: '/community-outreach',
  },
  {
    number: '03',
    category: 'EDUCATION',
    title: 'Education Initiative',
    location: 'Kiambu, Kenya',
    description:
      'Creating opportunities through education, empowerment and support for young people as they work towards a brighter and more promising future.',
    image: '/image.webp',
    href: '/education-initiative',
  },
];

export default function ReadOurArticles() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const pauseUntilRef = useRef(0);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = useCallback(() => {
    const container = scrollContainerRef.current;

    if (!container) return;

    const maxScroll =
      container.scrollWidth - container.clientWidth;

    setCanScrollLeft(container.scrollLeft > 5);
    setCanScrollRight(container.scrollLeft < maxScroll - 5);
  }, []);

  const pauseTemporarily = useCallback(() => {
    pauseUntilRef.current =
      Date.now() + INTERACTION_PAUSE;
  }, []);

  const scrollCarousel = useCallback(
    (direction: 'left' | 'right') => {
      const container = scrollContainerRef.current;

      if (!container) return;

      pauseTemporarily();

      const firstCard =
        container.querySelector<HTMLElement>(
          '[data-article-card]'
        );

      if (!firstCard) return;

      const cardWidth =
        firstCard.getBoundingClientRect().width;

      const gap = 24;
      const distance = cardWidth + gap;

      container.scrollBy({
        left: direction === 'right' ? distance : -distance,
        behavior: 'smooth',
      });
    },
    [pauseTemporarily]
  );

  // Keep the arrow states in sync with the carousel.
  useEffect(() => {
    const container = scrollContainerRef.current;

    if (!container) return;

    updateScrollState();

    container.addEventListener(
      'scroll',
      updateScrollState,
      { passive: true }
    );

    window.addEventListener(
      'resize',
      updateScrollState
    );

    return () => {
      container.removeEventListener(
        'scroll',
        updateScrollState
      );

      window.removeEventListener(
        'resize',
        updateScrollState
      );
    };
  }, [updateScrollState]);

  // Automatically advance the mobile carousel every minute.
  useEffect(() => {
    const container = scrollContainerRef.current;

    if (!container) return;

    const autoSlide = () => {
      // Only autoplay on mobile.
      if (window.innerWidth >= 768) return;

      // Do not move the carousel while the page is hidden.
      if (document.visibilityState !== 'visible') return;

      // Respect the user's recent interaction.
      if (Date.now() < pauseUntilRef.current) return;

      const cards = Array.from(
        container.querySelectorAll<HTMLElement>(
          '[data-article-card]'
        )
      );

      if (cards.length < 2) return;

      const containerRect =
        container.getBoundingClientRect();

      // Find the card closest to the left edge.
      let currentIndex = 0;
      let smallestDistance = Infinity;

      cards.forEach((card, index) => {
        const cardRect = card.getBoundingClientRect();

        const distance = Math.abs(
          cardRect.left - containerRect.left
        );

        if (distance < smallestDistance) {
          smallestDistance = distance;
          currentIndex = index;
        }
      });

      const isLastCard =
        currentIndex >= cards.length - 1;

      if (isLastCard) {
        // Loop smoothly back to the first article.
        container.scrollTo({
          left: 0,
          behavior: 'smooth',
        });

        return;
      }

      const nextCard = cards[currentIndex + 1];
      const nextCardRect =
        nextCard.getBoundingClientRect();

      // Convert the next card's visible position
      // into the carousel's scroll coordinate system.
      const targetPosition =
        container.scrollLeft +
        (nextCardRect.left - containerRect.left);

      container.scrollTo({
        left: targetPosition,
        behavior: 'smooth',
      });
    };

    const interval = window.setInterval(
      autoSlide,
      AUTO_SLIDE_INTERVAL
    );

    return () => {
      window.clearInterval(interval);
    };
  }, []);

  return (
    <section
      className="
        relative
        overflow-hidden
        bg-[#F7F4EC]
        py-20
        sm:py-24
        lg:py-32
      "
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">

        {/* Section introduction */}
        <div className="mb-12 flex flex-col justify-between gap-8 md:mb-16 md:flex-row md:items-end">

          <div className="max-w-2xl">

            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-[#A88957]" />

              <span className="
                text-[10px]
                font-semibold
                uppercase
                tracking-[0.28em]
                text-[#A88957]
              ">
                Stories & Impact
              </span>
            </div>

            <h2 className="
              max-w-2xl
              font-serif
              text-4xl
              font-medium
              leading-[1.12]
              tracking-[-0.04em]
              text-[#183C32]
              sm:text-5xl
              lg:text-6xl
            ">
              Stories that
              <span className="italic text-[#A88957]">
                {' '}inspire change.
              </span>
            </h2>

            <p className="
              mt-6
              max-w-xl
              text-sm
              leading-7
              text-[#62665F]
              sm:text-base
            ">
              Discover the initiatives, experiences and
              meaningful work making a difference in
              communities.
            </p>

          </div>

          <Link
            href="/media"
            className="
              group
              inline-flex
              w-fit
              items-center
              gap-4
              border-b
              border-[#A88957]
              pb-3
              text-[11px]
              font-semibold
              uppercase
              tracking-[0.18em]
              text-[#183C32]
              transition-colors
              hover:text-[#A88957]
            "
          >
            Explore all stories

            <span className="
              text-lg
              transition-transform
              duration-300
              group-hover:translate-x-1
            ">
              →
            </span>
          </Link>

        </div>

        {/* Desktop article layout */}
        <div className="
          hidden
          grid-cols-2
          gap-7
          md:grid
          lg:gap-10
        ">

          {/* Featured article */}
          <article className="group flex flex-col">

            <Link
              href={articles[0].href}
              className="relative block aspect-[1.08/1] overflow-hidden bg-[#E7E2D7]"
            >
              <Image
                src={articles[0].image}
                alt={articles[0].title}
                fill
                priority
                sizes="(max-width: 1024px) 50vw, 600px"
                className="
                  object-cover
                  transition-transform
                  duration-700
                  ease-out
                  group-hover:scale-[1.04]
                "
              />

              <div className="
                absolute
                inset-0
                bg-gradient-to-t
                from-black/45
                via-transparent
                to-transparent
              " />

              <span className="
                absolute
                bottom-6
                left-6
                border
                border-white/60
                px-4
                py-2
                text-[9px]
                font-semibold
                uppercase
                tracking-[0.2em]
                text-white
              ">
                Featured story
              </span>
            </Link>

            <div className="flex flex-1 flex-col pt-7">

              <div className="
                mb-4
                flex
                items-center
                gap-3
                text-[10px]
                font-semibold
                uppercase
                tracking-[0.2em]
                text-[#A88957]
              ">
                <span>{articles[0].category}</span>
                <span className="h-1 w-1 rounded-full bg-[#A88957]" />
                <span className="text-[#85877F]">
                  {articles[0].location}
                </span>
              </div>

              <Link href={articles[0].href}>
                <h3 className="
                  max-w-lg
                  font-serif
                  text-3xl
                  leading-tight
                  text-[#183C32]
                  transition-colors
                  duration-300
                  hover:text-[#A88957]
                  lg:text-4xl
                ">
                  {articles[0].title}
                </h3>
              </Link>

              <p className="
                mt-5
                max-w-lg
                text-sm
                leading-7
                text-[#686B64]
              ">
                {articles[0].description}
              </p>

              <Link
                href={articles[0].href}
                className="
                  group/link
                  mt-7
                  inline-flex
                  w-fit
                  items-center
                  gap-3
                  text-[10px]
                  font-semibold
                  uppercase
                  tracking-[0.18em]
                  text-[#183C32]
                "
              >
                Read the story

                <span className="
                  text-base
                  transition-transform
                  duration-300
                  group-hover/link:translate-x-1
                ">
                  →
                </span>
              </Link>

            </div>
          </article>

          {/* Supporting articles */}
          <div className="flex flex-col gap-8 lg:gap-10">

            {articles.slice(1).map((article) => (
              <article
                key={article.number}
                className="
                  group
                  grid
                  grid-cols-[0.9fr_1.1fr]
                  gap-6
                  border-b
                  border-[#DCD6C9]
                  pb-8
                  last:border-0
                  last:pb-0
                  lg:gap-8
                "
              >

                <Link
                  href={article.href}
                  className="
                    relative
                    block
                    aspect-[0.95/1]
                    overflow-hidden
                    bg-[#E7E2D7]
                  "
                >
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(max-width: 1024px) 25vw, 300px"
                    className="
                      object-cover
                      transition-transform
                      duration-700
                      ease-out
                      group-hover:scale-[1.05]
                    "
                  />
                </Link>

                <div className="flex flex-col justify-center">

                  <div className="
                    mb-3
                    flex
                    items-center
                    gap-3
                    text-[9px]
                    font-semibold
                    uppercase
                    tracking-[0.18em]
                    text-[#A88957]
                  ">
                    <span>{article.category}</span>
                  </div>

                  <Link href={article.href}>
                    <h3 className="
                      font-serif
                      text-2xl
                      leading-tight
                      text-[#183C32]
                      transition-colors
                      duration-300
                      hover:text-[#A88957]
                      lg:text-3xl
                    ">
                      {article.title}
                    </h3>
                  </Link>

                  <p className="
                    mt-3
                    line-clamp-3
                    text-xs
                    leading-6
                    text-[#686B64]
                    lg:text-sm
                  ">
                    {article.description}
                  </p>

                  <Link
                    href={article.href}
                    className="
                      mt-5
                      inline-flex
                      w-fit
                      items-center
                      gap-2
                      text-[9px]
                      font-semibold
                      uppercase
                      tracking-[0.17em]
                      text-[#183C32]
                    "
                  >
                    Read more
                    <span>→</span>
                  </Link>

                </div>

              </article>
            ))}

          </div>

        </div>

        {/* Mobile carousel */}
        <div className="md:hidden">

          <div
            ref={scrollContainerRef}
            onTouchStart={pauseTemporarily}
            onPointerDown={pauseTemporarily}
            className="
              flex
              snap-x
              snap-mandatory
              gap-6
              overflow-x-auto
              scroll-smooth
              pb-5
              [scrollbar-width:none]
              [&::-webkit-scrollbar]:hidden
            "
          >

            {articles.map((article) => (
              <article
                key={article.number}
                data-article-card
                className="
                  group
                  w-[86%]
                  shrink-0
                  snap-start
                "
              >

                <Link
                  href={article.href}
                  className="
                    relative
                    block
                    aspect-[0.88/1]
                    overflow-hidden
                    bg-[#E7E2D7]
                  "
                >

                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="86vw"
                    className="
                      object-cover
                      transition-transform
                      duration-700
                      ease-out
                      group-active:scale-[1.02]
                    "
                  />

                  <div className="
                    absolute
                    inset-0
                    bg-gradient-to-t
                    from-black/40
                    via-transparent
                    to-transparent
                  " />

                  <span className="
                    absolute
                    bottom-5
                    left-5
                    border
                    border-white/60
                    px-3
                    py-2
                    text-[9px]
                    font-semibold
                    uppercase
                    tracking-[0.18em]
                    text-white
                  ">
                    {article.category}
                  </span>

                </Link>

                <div className="pt-6">

                  <div className="
                    mb-3
                    flex
                    items-center
                    gap-3
                    text-[9px]
                    font-semibold
                    uppercase
                    tracking-[0.18em]
                    text-[#A88957]
                  ">
                    <span>{article.number}</span>

                    <span className="h-px w-6 bg-[#A88957]" />

                    <span className="text-[#85877F]">
                      {article.location}
                    </span>
                  </div>

                  <Link href={article.href}>
                    <h3 className="
                      font-serif
                      text-3xl
                      leading-tight
                      text-[#183C32]
                    ">
                      {article.title}
                    </h3>
                  </Link>

                  <p className="
                    mt-4
                    text-sm
                    leading-7
                    text-[#686B64]
                  ">
                    {article.description}
                  </p>

                  <Link
                    href={article.href}
                    className="
                      mt-6
                      inline-flex
                      items-center
                      gap-3
                      text-[10px]
                      font-semibold
                      uppercase
                      tracking-[0.18em]
                      text-[#183C32]
                    "
                  >
                    Read the story
                    <span className="text-base">→</span>
                  </Link>

                </div>

              </article>
            ))}

          </div>

          {/* Mobile carousel controls */}
          <div className="
            mt-8
            flex
            items-center
            justify-between
            border-t
            border-[#DCD6C9]
            pt-6
          ">

            <span className="
              text-[9px]
              font-semibold
              uppercase
              tracking-[0.2em]
              text-[#85877F]
            ">
              Explore our stories
            </span>

            <div className="flex items-center gap-3">

              <button
                type="button"
                aria-label="Previous article"
                disabled={!canScrollLeft}
                onClick={() => scrollCarousel('left')}
                className="
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-[#183C32]/30
                  text-lg
                  text-[#183C32]
                  transition-all
                  duration-300
                  hover:border-[#183C32]
                  hover:bg-[#183C32]
                  hover:text-white
                  disabled:cursor-not-allowed
                  disabled:opacity-30
                "
              >
                ←
              </button>

              <button
                type="button"
                aria-label="Next article"
                disabled={!canScrollRight}
                onClick={() => scrollCarousel('right')}
                className="
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-[#183C32]/30
                  text-lg
                  text-[#183C32]
                  transition-all
                  duration-300
                  hover:border-[#183C32]
                  hover:bg-[#183C32]
                  hover:text-white
                  disabled:cursor-not-allowed
                  disabled:opacity-30
                "
              >
                →
              </button>

            </div>

          </div>

        </div>

        {/* Bottom link */}
        <div className="
          mt-14
          border-t
          border-[#DCD6C9]
          pt-8
          text-center
          md:mt-20
        ">
          <Link
            href="/media"
            className="
              inline-flex
              items-center
              gap-4
              text-[10px]
              font-semibold
              uppercase
              tracking-[0.2em]
              text-[#183C32]
              transition-colors
              hover:text-[#A88957]
            "
          >
            View all media
            <span className="text-lg">↗</span>
          </Link>
        </div>

      </div>
    </section>
  );
}