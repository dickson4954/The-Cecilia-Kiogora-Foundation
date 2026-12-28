
import Image from 'next/image';
import Link from 'next/link';
import PageHero from './PageHero';

const values = [
  {
    number: '01',
    title: 'Education',
    description:
      'Enabling access to education and mentorship for children, especially from needy or marginalized communities.',
  },
  {
    number: '02',
    title: 'Healthcare',
    description:
      'Promoting health through awareness, screenings, and treatment support.',
  },
  {
    number: '03',
    title: 'Faith & Community',
    description:
      'Supporting faith communities to expand their outreach and social impact.',
  },
];

export default function Aboutus() {
  return (
    <main className="overflow-hidden bg-[#F8F4E8] text-[#183C32]">

      <PageHero
        title="About Us"
        subtitle="Empowering communities, transforming lives through sustainable change"
        image="/Cecilia (Banner Landscape for about us).webp"
        mobileImage="/About us.webp"
      />

      {/* Founder story */}
      <section className="relative px-5 py-20 sm:px-8 sm:py-28 lg:py-36">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-24">

          <div className="order-2 lg:order-1">
            <div className="mb-8 flex items-center gap-4">
              <span className="h-px w-12 bg-[#A88957]" />
              <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#A88957]">
                Our story & purpose
              </span>
            </div>

            <h2 className="max-w-2xl font-serif text-4xl font-medium leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
              We didn&apos;t start this to build another brand.
              <span className="text-[#A88957]"> We started it to make a difference.</span>
            </h2>

            <div className="my-9 h-px w-20 bg-[#A88957]/70" />

            <p className="max-w-xl text-base leading-8 text-[#4E5A51] sm:text-lg">
              We started this foundation with a simple belief: that every
              person deserves access to quality education, healthcare, and
              the opportunity to build a better life. Our work is driven by
              the communities we serve, and we are committed to creating
              lasting, sustainable change that empowers individuals and
              transforms lives.
            </p>

            <div className="mt-10 flex items-center gap-4">
              <span className="h-12 w-px bg-[#A88957]" />
              <div>
                <p className="font-serif text-xl italic text-[#183C32]">
                  A legacy of purpose. A future of possibility.
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#8A806E]">
                  The Cecilia Kiogora Foundation
                </p>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="relative mx-auto max-w-[490px]">
              <div className="absolute -right-3 -top-3 h-full w-full rounded-tl-[150px] rounded-br-[150px] border border-[#A88957]/60 sm:-right-5 sm:-top-5" />

              <div className="relative overflow-hidden rounded-tl-[150px] rounded-br-[150px] bg-[#E8E1D2]">
                <Image
  src="/Cecilia Kiogora Potrait.jpg"
  alt="Portrait of Cecilia Kiogora, founder of The Cecilia Kiogora Foundation"
  width={600}
  height={760}
  priority
  sizes="(max-width: 1024px) 90vw, 490px"
  className="h-[460px] w-full object-cover object-center sm:h-[580px]"
/>
              </div>

              <div className="absolute -bottom-7 left-5 right-5 border border-[#A88957]/30 bg-[#F8F4E8] px-5 py-5 shadow-lg sm:left-10 sm:right-10">
                <p className="font-serif text-xl font-medium">
                  Cecilia Kiogora
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#8A806E]">
                  Founder of The Cecilia Kiogora Foundation
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Mission and vision */}
      <section className="bg-[#EFEADD] px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="mb-14 max-w-2xl">
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-12 bg-[#A88957]" />
              <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#A88957]">
                What guides us
              </span>
            </div>

            <h2 className="font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
              Rooted in purpose.
              <span className="block italic text-[#A88957]">
                Guided by possibility.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-[#596057]">
              Our mission and vision shape every step we take and every
              community we serve.
            </p>
          </div>

          <div className="grid gap-7 lg:grid-cols-2 lg:gap-10">

            {/* Mission */}
            <article className="group overflow-hidden bg-[#F8F4E8]">
              <div className="relative h-[260px] overflow-hidden sm:h-[340px]">
                <Image
                  src="/Our mission.webp"
                  alt="Our Mission"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#183C32]/10" />
                <span className="absolute bottom-5 left-6 text-xs font-semibold uppercase tracking-[0.25em] text-white">
                  01 — Our purpose
                </span>
              </div>

              <div className="p-7 sm:p-10">
                <h3 className="font-serif text-3xl sm:text-4xl">
                  Our Mission
                </h3>

                <p className="mt-5 text-sm leading-7 text-[#596057] sm:text-base">
                  To honor Cecilia&apos;s legacy by:
                </p>

                <div className="mt-7 space-y-6">
                  {values.map((value) => (
                    <div
                      key={value.number}
                      className="flex gap-5 border-t border-[#D8CFBD] pt-5"
                    >
                      <span className="pt-1 text-sm tracking-widest text-[#A88957]">
                        {value.number}
                      </span>
                      <div>
                        <h4 className="font-semibold text-[#183C32]">
                          {value.title}
                        </h4>
                        <p className="mt-2 text-sm leading-7 text-[#596057]">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </article>

            {/* Vision */}
            <article className="group overflow-hidden bg-[#F8F4E8]">
              <div className="relative h-[260px] overflow-hidden sm:h-[340px]">
                <Image
                  src="/Our Vision.webp"
                  alt="Our Vision"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#183C32]/10" />
                <span className="absolute bottom-5 left-6 text-xs font-semibold uppercase tracking-[0.25em] text-white">
                  02 — Our aspiration
                </span>
              </div>

              <div className="flex min-h-[420px] flex-col justify-between p-7 sm:p-10">
                <div>
                  <h3 className="font-serif text-3xl sm:text-4xl">
                    Our Vision
                  </h3>

                  <p className="mt-8 max-w-lg font-serif text-2xl leading-relaxed text-[#183C32] sm:text-3xl">
                    A society where women, children, and communities are
                    empowered through health, education, and faith, living
                    with dignity, hope, and opportunity.
                  </p>
                </div>

                <div className="mt-12 flex items-center gap-4">
                  <span className="h-px w-12 bg-[#A88957]" />
                  <span className="text-xs uppercase tracking-[0.2em] text-[#8A806E]">
                    Dignity · Hope · Opportunity
                  </span>
                </div>
              </div>
            </article>

          </div>
        </div>
      </section>

      {/* Closing invitation */}
      <section className="px-5 py-20 sm:px-8 sm:py-28 lg:py-32">
        <div className="relative mx-auto max-w-7xl overflow-hidden bg-[#183C32] px-7 py-16 text-center sm:px-14 sm:py-24 lg:px-24">

          <div className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full border border-[#D2AD70]/20" />
          <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full border border-[#D2AD70]/20" />

          <div className="relative mx-auto max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#D2AD70]">
              Be part of the story
            </span>

            <h2 className="mt-7 font-serif text-4xl leading-tight text-[#F8F4E8] sm:text-5xl lg:text-6xl">
              Meaningful change begins when we come together.
            </h2>

            <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#E2E5DB]/80 sm:text-lg">
              Together, we can create lasting change. Your support helps us
              continue our mission to empower communities and transform
              lives through education, healthcare, and sustainable
              development.
            </p>

            <Link
              href="/contact"
              className="mt-10 inline-flex items-center justify-center gap-4 border border-[#D2AD70] bg-[#D2AD70] px-9 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-[#183C32] transition-all duration-300 hover:bg-transparent hover:text-[#F8F4E8]"
            >
              Get Involved
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
