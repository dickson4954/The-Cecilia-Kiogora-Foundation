
'use client';

import Image from 'next/image';
import Link from 'next/link';
import PageHero from './PageHero';

const children = [
  {
    name: 'Tim Kiogora',
    image: '/image-1.webp',
    description: 'Carrying forward a legacy of family, values and purpose.',
  },
  {
    name: 'Mark Kiogora',
    image: '/image-2.webp',
    description: 'Part of the next generation inspired by her legacy.',
  },
  {
    name: 'Gloria Kiogora',
    image: '/Gloria Kiogora.jpg',
    description: 'A continuing part of the family story she cherished.',
  },
];

export default function Biography() {
  return (
    <main className="overflow-hidden bg-[#F7F4EC] text-[#252A27]">

      {/* HERO */}
      <PageHero
        title="Biography"
        subtitle="In loving memory of Rugoji Cecilia Ncekei — her legacy lives on"
        image="/Cecilia (Banner Landscape).webp"
        mobileImage="/Cecilia  mobile.webp"
      />

      {/* INTRODUCTION */}
      <section className="relative px-5 pb-20 pt-20 sm:px-10 sm:pb-28 sm:pt-28 lg:px-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">

          <div className="max-w-2xl">
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-[#A88957]">
              Remembering our founder
            </p>

            <h2 className="font-serif text-4xl leading-[1.15] text-[#183C32] sm:text-5xl lg:text-6xl">
              Some lives leave a light that never fades.
            </h2>

            <div className="my-8 h-px w-20 bg-[#C5A46D]" />

            <p className="mb-5 text-lg leading-8 text-[#55584F]">
              The inspiring story and lasting legacy of
              <span className="font-semibold text-[#183C32]">
                {' '}Rugoji Cecilia Ncekei
              </span>,
              born on 16 November 1969.
            </p>

            <p className="text-base leading-8 text-[#686A62]">
              A woman remembered for her compassion, her commitment
              to others and her belief in the power of communities
              to create meaningful change.
            </p>

            <div className="mt-10 flex items-center gap-4">
              <span className="h-px w-10 bg-[#C5A46D]" />
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-[#183C32]">
                Her story. Her impact. Her legacy.
              </span>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[430px]">
            <div className="relative rounded-t-full border border-[#D8C9A9] p-2.5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-[#E9E2D5]">
                <Image
                  src="/Cecilia Kiogora Potrait.jpg"
                  alt="Portrait of Rugoji Cecilia Ncekei"
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, 430px"
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="relative z-10 mx-5 -mt-1 border border-[#D8C9A9] bg-[#F7F4EC] px-5 py-5 text-center shadow-sm">
              <h3 className="font-serif text-2xl text-[#183C32]">
                Rugoji Cecilia Ncekei
              </h3>
              <p className="mt-2 text-xs uppercase tracking-[0.22em] text-[#A88957]">
                Founder · 1969
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* HER STORY */}
      <section className="relative bg-[#183C32] px-5 py-20 text-[#F7F4EC] sm:px-10 sm:py-28 lg:px-20">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border border-[#D2AD70]/20" />

        <div className="relative mx-auto max-w-5xl">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-[#D2AD70]">
            The woman behind the mission
          </p>

          <h2 className="max-w-3xl font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
            A heart for people. A vision for change.
          </h2>

          <div className="my-9 h-px w-20 bg-[#D2AD70]" />

          <div className="grid gap-8 text-base leading-8 text-white/75 md:grid-cols-2 md:gap-12">
            <div className="space-y-6">
              <p>
                Rugoji Cecilia Ncekei was a passionate advocate for
                community development and social change. Her vision
                was rooted in a simple but powerful belief: that
                communities could overcome the challenges they faced
                when people came together with compassion, purpose
                and a willingness to serve.
              </p>

              <p>
                Her commitment to making a difference extended beyond
                words. She believed in creating opportunities,
                supporting those in need and helping individuals
                discover the possibilities available to them.
              </p>
            </div>

            <div className="space-y-6">
              <p>
                Although she is no longer with us, the values she
                stood for continue through the work of The Cecilia
                Kiogora Foundation. Her legacy remains a reminder
                that meaningful change begins with caring for others.
              </p>

              <p>
                Cecilia was married to Norman Kiogora and blessed
                with three children: Tim, Mark and Gloria. Her family
                remains an important part of the story she leaves
                behind, continuing to honour her memory and the
                values she cherished.
              </p>
            </div>
          </div>

          <div className="mt-12 border-l-2 border-[#D2AD70] pl-6">
            <p className="font-serif text-2xl italic leading-relaxed text-[#F0D9B1] sm:text-3xl">
              Her legacy is not measured only by the years she lived,
              but by the lives she continues to inspire.
            </p>
          </div>
        </div>
      </section>

      {/* FAMILY */}
      <section className="px-5 py-20 sm:px-10 sm:py-28 lg:px-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 max-w-2xl">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#A88957]">
              Beyond the foundation
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#183C32] sm:text-5xl">
              A family. A shared journey. A lasting legacy.
            </h2>
          </div>

          <div className="grid items-center gap-10 rounded-2xl border border-[#E5DDCE] bg-[#FBF9F4] p-5 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:p-10">

            {/* FAMILY PHOTOGRAPH CARD */}
            <div className="mx-auto w-full max-w-[460px]">
              <div className="border border-[#D8C9A9] bg-[#F0EBE1] p-3 shadow-sm">
                <div className="overflow-hidden bg-[#E9E2D5]">
                  <Image
                    src="/Kiogora and Cecilia.webp"
                    alt="Norman and Cecilia Kiogora together"
                    width={1200}
                    height={800}
                    sizes="(max-width: 768px) 90vw, 460px"
                    className="h-auto w-full object-contain"
                  />
                </div>

                <div className="px-3 pb-2 pt-5 text-center">
                  <p className="font-serif text-xl text-[#183C32]">
                    Norman & Cecilia
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-[#A88957]">
                    Family · Love · Togetherness
                  </p>
                </div>
              </div>

              <p className="mt-4 text-center text-xs tracking-wide text-[#898477]">
                A cherished part of Cecilia's story
              </p>
            </div>

            {/* FAMILY STORY */}
            <div className="max-w-xl">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#A88957]">
                The people closest to her heart
              </p>

              <h3 className="font-serif text-3xl leading-tight text-[#183C32] sm:text-4xl">
                Her family was part of the purpose she lived for.
              </h3>

              <div className="my-7 h-px w-16 bg-[#C5A46D]" />

              <p className="mb-5 text-base leading-8 text-[#62645C]">
                Cecilia shared her life with Norman Kiogora. Together,
                they built a family and shared a commitment to the
                people and communities around them.
              </p>

              <p className="mb-5 text-base leading-8 text-[#62645C]">
                Their family was blessed with three children,
                Tim, Mark and Gloria. The love and values Cecilia
                nurtured remain an enduring part of their family story.
              </p>

              <a
                href="https://kise.ac.ke/norman-kiogora/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 border-b border-[#A88957] pb-2 text-sm font-semibold text-[#183C32] transition-colors hover:text-[#A88957]"
              >
                Learn more about Norman
                <span aria-hidden="true">↗</span>
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* CHILDREN */}
      <section className="bg-[#EFEAE0] px-5 py-20 sm:px-10 sm:py-28 lg:px-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#A88957]">
                The next generation
              </p>

              <h2 className="font-serif text-4xl text-[#183C32] sm:text-5xl">
                Her children
              </h2>
            </div>

            <p className="max-w-md text-base leading-7 text-[#686A62]">
              The family remains an important part of Cecilia's
              enduring story and the values she leaves behind.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {children.map((child, index) => (
              <article
                key={child.name}
                className="group overflow-hidden border border-[#DED5C5] bg-[#F7F4EC] transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#E5DED1]">
                  <Image
                    src={child.image}
                    alt={child.name}
                    fill
                    sizes="(max-width: 768px) 90vw, 33vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/70 bg-[#183C32]/80 text-xs text-white backdrop-blur-sm">
                    0{index + 1}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-serif text-2xl text-[#183C32]">
                    {child.name}
                  </h3>

                  <div className="my-4 h-px w-12 bg-[#C5A46D]" />

                  <p className="text-sm leading-7 text-[#77776E]">
                    {child.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* GOLDEN GIRLS */}
      <section className="px-5 py-20 sm:px-10 sm:py-28 lg:px-20">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-2xl bg-[#183C32] lg:grid-cols-2">

          <div className="relative flex min-h-[340px] flex-col justify-end overflow-hidden p-8 sm:p-12">
            <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-[#D2AD70]/20" />
            <div className="absolute -left-10 -top-10 h-44 w-44 rounded-full border border-[#D2AD70]/20" />

            <p className="relative mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#D2AD70]">
              A vision that continues
            </p>

            <h2 className="relative max-w-lg font-serif text-4xl leading-tight text-[#F7F4EC] sm:text-5xl">
              Empowering women. Inspiring generations.
            </h2>

            <p className="relative mt-6 text-sm uppercase tracking-[0.2em] text-white/50">
              The Golden Girls Initiative
            </p>
          </div>

          <div className="flex flex-col justify-center bg-[#EDE6D8] p-8 sm:p-12">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#A88957]">
              Continuing her vision
            </p>

            <h3 className="font-serif text-3xl leading-tight text-[#183C32] sm:text-4xl">
              Every girl deserves the opportunity to become more.
            </h3>

            <div className="my-7 h-px w-16 bg-[#C5A46D]" />

            <p className="text-base leading-8 text-[#65665D]">
              The Golden Girls initiative represents Cecilia's
              commitment to empowering women and girls in the
              community. Through mentorship, education and support
              programmes, the initiative seeks to create opportunities
              for women to pursue their dreams and become leaders
              in their own right.
            </p>

            <p className="mt-5 text-base leading-8 text-[#65665D]">
              It is a reflection of a vision in which women and girls
              are encouraged, supported and given room to shape
              their own futures.
            </p>
          </div>

        </div>
      </section>

      {/* CLOSING */}
      <section className="relative overflow-hidden bg-[#183C32] px-5 py-24 text-center sm:px-10 sm:py-32">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/5" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#D2AD70]/10" />

        <div className="relative mx-auto max-w-3xl">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-[#D2AD70]">
            Her legacy lives on
          </p>

          <h2 className="font-serif text-4xl leading-tight text-[#F7F4EC] sm:text-5xl lg:text-6xl">
            A legacy is not only remembered. It is continued.
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-base leading-8 text-white/70">
            The Cecilia Kiogora Foundation carries forward a vision
            of compassion, opportunity and meaningful change.
            Join us in making a difference in the lives of others.
          </p>

          <Link
            href="/contact"
            className="mt-10 inline-flex items-center gap-4 border border-[#D2AD70] bg-[#D2AD70] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#183C32] transition-all duration-300 hover:bg-transparent hover:text-[#F7F4EC]"
          >
            Be part of the legacy
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

    </main>
  );
}
