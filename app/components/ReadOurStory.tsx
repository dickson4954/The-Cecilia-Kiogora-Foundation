'use client';

import Link from 'next/link';
import Image from 'next/image';

const stories = [
  {
    number: '01',
    eyebrow: 'The Foundation',
    title: 'Who We Are',
    description:
      'Discover the purpose, values and pillars that guide our commitment to transforming lives and strengthening communities.',
    link: '/aboutus',
    linkText: 'Discover our foundation',
    image: '/Cecilia (Banner Landscape for about us).webp',
    imageAlt: 'The Cecilia Kiogora Foundation',
  },
  {
    number: '02',
    eyebrow: 'The Woman Behind the Vision',
    title: "Our Founder's Story",
    description:
      'Explore the journey of Cecilia Kiogora, the experiences that shaped her vision and the inspiration behind the foundation.',
    link: '/biography',
    linkText: "Discover Cecilia's journey",
    image: '/Cecilia (Banner Landscape).webp',
    imageAlt: 'Cecilia Kiogora, founder of the foundation',
  },
];

export default function ReadOurStory() {
  return (
    <section
      className="relative isolate overflow-hidden py-20 sm:py-24 lg:py-32"
      style={{ backgroundColor: '#F7F4EC' }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full border"
        style={{ borderColor: 'rgba(210,173,112,0.18)' }}
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">

        {/* Section introduction */}
        <div className="mx-auto mb-16 max-w-3xl text-center lg:mb-20">
          <div className="mb-6 flex items-center justify-center gap-3">
            <span
              className="h-px w-9"
              style={{ backgroundColor: '#D2AD70' }}
            />
            <span
              className="text-[10px] font-semibold uppercase tracking-[0.3em]"
              style={{ color: '#987747' }}
            >
              Our Journey & Purpose
            </span>
            <span
              className="h-px w-9"
              style={{ backgroundColor: '#D2AD70' }}
            />
          </div>

          <h2
            className="text-4xl font-medium leading-tight tracking-[-0.045em] sm:text-5xl lg:text-6xl"
            style={{ color: '#183C32' }}
          >
            Every great mission
            <span className="block italic" style={{ color: '#A88957' }}>
              has a story.
            </span>
          </h2>

          <p
            className="mx-auto mt-7 max-w-2xl text-base leading-8 sm:text-lg"
            style={{ color: '#62675F' }}
          >
            Behind the work of The Cecilia Kiogora Foundation is a story
            of purpose, compassion and a vision to make a meaningful
            difference in the lives of others.
          </p>
        </div>

        {/* Story features */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
          {stories.map((story) => (
            <Link
              key={story.number}
              href={story.link}
              className="group block"
            >
              <article className="h-full">

                {/* Image */}
                <div className="relative aspect-[5/3] overflow-hidden rounded-tl-[4rem] rounded-br-[4rem] rounded-tr-sm rounded-bl-sm bg-[#E8E3D8]">
                  <Image
                    src={story.image}
                    alt={story.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                  />

                  <div
                    className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-60"
                    style={{
                      background:
                        'linear-gradient(180deg, transparent 45%, rgba(15,35,27,0.32) 100%)',
                    }}
                  />

                  <span
                    className="absolute left-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border text-xs font-semibold backdrop-blur-md"
                    style={{
                      borderColor: 'rgba(247,244,236,0.7)',
                      color: '#F7F4EC',
                      backgroundColor: 'rgba(24,60,50,0.32)',
                    }}
                  >
                    {story.number}
                  </span>

                  <span
                    className="absolute bottom-6 left-7 text-[10px] font-semibold uppercase tracking-[0.24em]"
                    style={{ color: '#F7F4EC' }}
                  >
                    {story.eyebrow}
                  </span>
                </div>

                {/* Story content */}
                <div className="px-2 pb-3 pt-8 sm:px-4">
                  <h3
                    className="text-2xl font-medium tracking-[-0.035em] transition-colors duration-300 sm:text-3xl"
                    style={{ color: '#183C32' }}
                  >
                    {story.title}
                  </h3>

                  <p
                    className="mt-4 max-w-lg text-sm leading-7 sm:text-base"
                    style={{ color: '#62675F' }}
                  >
                    {story.description}
                  </p>

                  <div
                    className="mt-7 flex w-fit items-center gap-4 border-b pb-3 text-xs font-semibold uppercase tracking-[0.13em] transition-all duration-300 group-hover:gap-6"
                    style={{
                      color: '#183C32',
                      borderColor: '#D2AD70',
                    }}
                  >
                    <span>{story.linkText}</span>

                    <span
                      aria-hidden="true"
                      className="text-lg"
                      style={{ color: '#A88957' }}
                    >
                      →
                    </span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>

        {/* Closing detail */}
        <div
          className="mt-16 flex justify-center border-t pt-8 lg:mt-20"
          style={{ borderColor: 'rgba(24,60,50,0.14)' }}
        >
          <p
            className="text-center text-[10px] font-medium uppercase tracking-[0.24em]"
            style={{ color: '#8C7047' }}
          >
            Discover the purpose. Understand the vision. Be part of the impact.
          </p>
        </div>
      </div>
    </section>
  );
}
