'use client';

import Image from 'next/image';
import Link from 'next/link';

import Partners from './components/Partners';
import ReadOurStory from './components/ReadOurStory';
import ReadOurArticles from './components/ReadOurArticles';
import BrandMarquee from './components/BrandMarquee';

export default function HomePageClient() {
  return (
    <main className="homepage overflow-hidden bg-[#F7F4EC] text-[#183C32]">

      {/* Editorial homepage hero */}
      <section className="relative isolate min-h-[760px] overflow-hidden bg-[#F7F4EC] pt-32 sm:pt-36 lg:min-h-[820px] lg:pt-40">

        {/* Subtle background details */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-32 h-[520px] w-[520px] rounded-full border border-[#D2AD70]/20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-48 h-[380px] w-[380px] rounded-full border border-[#D2AD70]/15"
        />

        <div className="relative mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-5 pb-16 sm:px-8 lg:min-h-[650px] lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 lg:px-16 xl:px-20">

          {/* Left: Foundation message */}
          <div className="relative z-10 max-w-[650px] py-4 lg:py-12">

            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-[#D2AD70]" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#8B7048] sm:text-xs">
                The Cecilia Kiogora Foundation
              </p>
            </div>

            <h1 className="font-[var(--font-power-grotesque)] text-[clamp(3.2rem,6.2vw,6.2rem)] font-normal leading-[0.98] tracking-[-0.055em] text-[#183C32]">
              A legacy of
              <span className="block">compassion.</span>
              <span className="mt-1 block text-[#B18D56]">
                A future of hope.
              </span>
            </h1>

            <p className="mt-8 max-w-[510px] text-base leading-8 text-[#62665D] sm:text-lg sm:leading-9">
              Inspired by the life and legacy of Rugoji Cecilia Ncekei,
              we are committed to making a meaningful difference through
              cancer care, education and community outreach.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">

              <Link
                href="/whatwedo"
                className="group inline-flex min-h-[54px] items-center justify-center gap-4 rounded-full bg-[#183C32] px-7 text-sm font-semibold tracking-wide text-[#F7F4EC] shadow-[0_10px_30px_rgba(24,60,50,0.12)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#245744]"
              >
                Discover our mission
                <span className="text-[#D2AD70] transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>

              <Link
                href="/donate"
                className="inline-flex min-h-[54px] items-center justify-center rounded-full border border-[#183C32]/20 px-7 text-sm font-semibold tracking-wide text-[#183C32] transition-all duration-300 hover:border-[#D2AD70] hover:bg-[#D2AD70]/10"
              >
                Support our work
              </Link>

            </div>

            <div className="mt-12 flex items-center gap-4 border-t border-[#183C32]/10 pt-6">
              <span className="h-8 w-[2px] bg-[#D2AD70]" />
              <p className="text-xs leading-6 tracking-wide text-[#77786E]">
                Honouring a life.
                <span className="block font-semibold text-[#183C32]">
                  Continuing a legacy.
                </span>
              </p>
            </div>
          </div>

          {/* Right: Cecilia's portrait */}
          <div className="relative mx-auto w-full max-w-[520px] lg:ml-auto lg:mr-0">

            {/* Decorative gold frame */}
            <div
              aria-hidden="true"
              className="absolute -right-3 -top-3 h-full w-full rounded-t-[48%] rounded-b-[10px] border border-[#D2AD70]/60 sm:-right-5 sm:-top-5"
            />

            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[48%] rounded-b-[10px] bg-[#E8E1D2] shadow-[0_25px_70px_rgba(24,60,50,0.13)]">

              <Image
                src="/Cecilia Kiogora Potrait.jpg"
                alt="Portrait of Cecilia Kiogora"
                fill
                priority
                sizes="(max-width: 768px) 90vw, (max-width: 1200px) 45vw, 520px"
                className="object-cover object-center"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#183C32]/25 via-transparent to-transparent" />
            </div>

            {/* Portrait caption */}
            <div className="absolute -bottom-5 left-4 right-4 flex items-center justify-between gap-4 rounded-xl border border-[#D2AD70]/25 bg-[#F7F4EC]/95 px-5 py-4 shadow-[0_12px_35px_rgba(24,60,50,0.10)] backdrop-blur-xl sm:-left-10 sm:right-8 sm:px-7">
              <div>
                <p className="font-[var(--font-power-grotesque)] text-lg text-[#183C32] sm:text-xl">
                  Rugoji Cecilia Ncekei
                </p>
                <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-[#8B7048] sm:text-[10px]">
                  Her legacy lives on
                </p>
              </div>

              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D2AD70]/50 text-lg text-[#B18D56]"
              >
                ✦
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* Existing homepage sections */}
      <BrandMarquee />
      <Partners />
      <ReadOurStory />
      <ReadOurArticles />

    </main>
  );
}
