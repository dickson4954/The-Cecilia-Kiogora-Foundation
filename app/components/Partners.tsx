import Link from 'next/link';

export default function Partners() {
  return (
    <section
      aria-labelledby="partners-heading"
      className="relative isolate overflow-hidden"
      style={{ backgroundColor: '#F7F4EC' }}
    >
      {/* Decorative editorial details */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full border"
        style={{ borderColor: 'rgba(210,173,112,0.22)' }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full border"
        style={{ borderColor: 'rgba(210,173,112,0.18)' }}
      />

      <div className="relative mx-auto max-w-7xl px-6 py-20 sm:px-10 md:py-28 lg:px-16">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">

          {/* Editorial introduction */}
          <div>
            <div className="mb-7 flex items-center gap-3">
              <span
                className="h-px w-10"
                style={{ backgroundColor: '#D2AD70' }}
              />
              <span
                className="text-[10px] font-semibold uppercase tracking-[0.28em]"
                style={{ color: '#8C7047' }}
              >
                Collaboration & Impact
              </span>
            </div>

            <h2
              id="partners-heading"
              className="max-w-xl text-4xl font-medium leading-[1.12] tracking-[-0.045em] sm:text-5xl lg:text-[3.65rem]"
              style={{ color: '#183C32' }}
            >
              Meaningful change
              <span className="block italic" style={{ color: '#A88957' }}>
                happens together.
              </span>
            </h2>

            <p
              className="mt-7 max-w-lg text-base leading-8 sm:text-lg"
              style={{ color: '#62675F' }}
            >
              Lasting impact grows through shared purpose. We welcome
              organisations, businesses and individuals who believe in
              creating meaningful opportunities and making a difference
              in people’s lives.
            </p>

            <div className="mt-9">
              <Link
                href="/partners"
                className="group inline-flex items-center gap-5 border-b pb-3 text-sm font-semibold tracking-wide transition-colors duration-300 hover:opacity-70"
                style={{
                  color: '#183C32',
                  borderColor: '#D2AD70',
                }}
              >
                <span>Become a Partner</span>
                <span
                  aria-hidden="true"
                  className="text-xl transition-transform duration-300 group-hover:translate-x-1"
                  style={{ color: '#A88957' }}
                >
                  →
                </span>
              </Link>
            </div>
          </div>

          {/* Partnership statement */}
          <div
            className="relative overflow-hidden px-7 py-10 sm:px-12 sm:py-14 lg:px-14 lg:py-16"
            style={{
              backgroundColor: '#183C32',
              borderRadius: '2px',
            }}
          >
            <div
              aria-hidden="true"
              className="absolute right-0 top-0 h-32 w-32 translate-x-1/2 -translate-y-1/2 rounded-full border"
              style={{ borderColor: 'rgba(210,173,112,0.35)' }}
            />

            <div
              className="mb-9 h-px w-14"
              style={{ backgroundColor: '#D2AD70' }}
            />

            <p
              className="text-[10px] font-semibold uppercase tracking-[0.28em]"
              style={{ color: '#D2AD70' }}
            >
              A shared vision
            </p>

            <blockquote
              className="mt-6 text-2xl font-medium leading-relaxed tracking-[-0.025em] sm:text-3xl"
              style={{ color: '#F7F4EC' }}
            >
              “Together, we can turn shared values into meaningful action
              and create an impact that reaches further.”
            </blockquote>

            <div
              className="mt-10 border-t pt-6"
              style={{ borderColor: 'rgba(247,244,236,0.18)' }}
            >
              <p
                className="text-xs leading-6 tracking-wide"
                style={{ color: 'rgba(247,244,236,0.68)' }}
              >
                We believe in collaboration built on trust, shared purpose
                and a commitment to positive change.
              </p>
            </div>
          </div>
        </div>

        {/* Closing invitation */}
        <div
          className="mt-16 flex flex-col gap-4 border-t pt-7 sm:flex-row sm:items-center sm:justify-between"
          style={{ borderColor: 'rgba(24,60,50,0.16)' }}
        >
          <p
            className="text-sm leading-7"
            style={{ color: '#62675F' }}
          >
            Have a vision for making a difference? Let’s explore what we
            can achieve together.
          </p>

          <Link
            href="/partners"
            className="w-fit text-xs font-semibold uppercase tracking-[0.18em] transition-opacity hover:opacity-60"
            style={{ color: '#183C32' }}
          >
            Explore partnerships <span style={{ color: '#A88957' }}>↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
