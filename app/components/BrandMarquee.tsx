export default function BrandMarquee() {
  const announcements = [
    'Upcoming events',
    'Community initiatives',
    'Be part of our mission',
    'Together, we make a difference',
  ];

  return (
    <section
      aria-label="Foundation announcements"
      className="relative z-10 overflow-hidden border-y border-[#D2AD70]/25 bg-[#183C32] py-4 sm:py-5"
    >
      <div className="mx-auto flex max-w-[1440px] items-center gap-6 px-5 sm:px-8 lg:px-16">

        <div className="relative z-10 hidden shrink-0 items-center gap-3 border-r border-[#D2AD70]/30 pr-6 sm:flex">
          <span className="h-2 w-2 rounded-full bg-[#D2AD70]" />
          <span className="whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.24em] text-[#D2AD70]">
            Foundation journal
          </span>
        </div>

        <div className="min-w-0 flex-1 overflow-hidden">
          <div className="foundation-marquee-track flex w-max items-center">
            {[0, 1].map((group) => (
              <div
                key={group}
                aria-hidden={group === 1}
                className="flex shrink-0 items-center"
              >
                {announcements.map((announcement) => (
                  <div
                    key={`${group}-${announcement}`}
                    className="flex shrink-0 items-center gap-5 px-5 sm:gap-8 sm:px-8"
                  >
                    <span className="whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.17em] text-[#F7F4EC] sm:text-xs">
                      {announcement}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-sm text-[#D2AD70]"
                    >
                      ✦
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <span
          aria-hidden="true"
          className="hidden shrink-0 text-xl text-[#D2AD70] sm:block"
        >
          ↗
        </span>
      </div>

      <style jsx>{`
        .foundation-marquee-track {
          animation: foundation-marquee 32s linear infinite;
        }

        .foundation-marquee-track:hover {
          animation-play-state: paused;
        }

        @keyframes foundation-marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .foundation-marquee-track {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
