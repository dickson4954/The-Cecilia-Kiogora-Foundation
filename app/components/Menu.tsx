
'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';

interface MenuProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About us', href: '/aboutus' },
  { label: 'Biography', href: '/biography' },
  { label: 'What we do', href: '/whatwedo' },
  { label: 'Our team', href: '/ourteam' },
  { label: 'Contact', href: '/contact' },
];

export default function Menu({ isOpen, setIsOpen }: MenuProps) {
  const pathname = usePathname();

  const menuRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const mountedRef = useRef(false);

  useEffect(() => {
    const root = document.documentElement;

    if (isOpen) {
      root.classList.add('menu-lock');
    } else {
      root.classList.remove('menu-lock');
    }

    return () => root.classList.remove('menu-lock');
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleEscape);

    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, setIsOpen]);

  useEffect(() => {
    const menu = menuRef.current;
    const content = contentRef.current;
    const links = linksRef.current;
    const info = infoRef.current;

    if (!menu || !content || !links || !info) return;

    const items = Array.from(
      links.querySelectorAll<HTMLElement>('[data-menu-link]')
    );

    if (!mountedRef.current) {
      mountedRef.current = true;

      gsap.set(menu, { autoAlpha: 0, xPercent: 100 });
      gsap.set(content, { opacity: 0, y: 24 });
      gsap.set(items, { opacity: 0, x: 25 });
      gsap.set(info, { opacity: 0, y: 20 });

      return;
    }

    timelineRef.current?.kill();

    if (isOpen) {
      gsap.set(menu, { autoAlpha: 1 });

      const timeline = gsap.timeline();
      timelineRef.current = timeline;

      timeline
        .to(menu, {
          xPercent: 0,
          duration: 0.8,
          ease: 'power4.out',
        })
        .to(
          content,
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power3.out',
          },
          '-=0.35'
        )
        .to(
          items,
          {
            opacity: 1,
            x: 0,
            duration: 0.55,
            stagger: 0.075,
            ease: 'power3.out',
          },
          '-=0.3'
        )
        .to(
          info,
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power3.out',
          },
          '-=0.35'
        );
    } else {
      const timeline = gsap.timeline({
        onComplete: () => {
          gsap.set(menu, { autoAlpha: 0 });
        },
      });

      timelineRef.current = timeline;

      timeline
        .to([content, info], {
          opacity: 0,
          y: 12,
          duration: 0.2,
          ease: 'power2.in',
        })
        .to(
          menu,
          {
            xPercent: 100,
            duration: 0.65,
            ease: 'power3.inOut',
          },
          '-=0.05'
        );
    }

    return () => {
      timelineRef.current?.kill();
    };
  }, [isOpen]);

  return (
    <div
      ref={menuRef}
      aria-hidden={!isOpen}
      inert={!isOpen}
      data-lenis-prevent
      className="mobile-menu-scroll fixed inset-0 z-[200] invisible overflow-x-hidden overflow-y-auto overscroll-y-contain bg-[#F7F4EC] text-[#183C32] [touch-action:pan-y] [-webkit-overflow-scrolling:touch]"
    >
      <div
        ref={contentRef}
        className="relative mx-auto flex min-h-[100dvh] w-full max-w-[1600px] flex-col px-6 py-6 sm:px-10 sm:py-8 lg:px-16 lg:py-10"
      >
        {/* HEADER */}
        <header className="flex items-center justify-between border-b border-[#183C32]/10 pb-5 sm:pb-7">
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3"
            tabIndex={isOpen ? 0 : -1}
          >
            <Image
              src="/mainlogo.webp"
              alt="The Cecilia Kiogora Foundation"
              width={64}
              height={64}
              className="h-12 w-12 object-contain sm:h-14 sm:w-14"
            />

            <span className="flex flex-col">
              <span className="text-[11px] font-bold tracking-[0.16em] sm:text-xs">
                CECILIA KIOGORA
              </span>
              <span className="mt-1 text-[9px] tracking-[0.3em] text-[#A88957]">
                FOUNDATION
              </span>
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close navigation menu"
            tabIndex={isOpen ? 0 : -1}
            className="group flex h-12 items-center gap-3 rounded-full border border-[#183C32]/15 px-4 transition-all hover:border-[#A88957] hover:bg-white"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em]">
              Close
            </span>
            <span className="text-xl leading-none transition-transform group-hover:rotate-90">
              ×
            </span>
          </button>
        </header>

        {/* MAIN CONTENT */}
        <main className="grid flex-1 items-center gap-12 py-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 lg:py-16">

          {/* NAVIGATION */}
          <section>
            <p className="mb-6 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A88957]">
              <span className="h-px w-8 bg-[#A88957]" />
              Explore the foundation
            </p>

            <h1 className="mb-9 max-w-xl font-serif text-4xl leading-tight text-[#183C32] sm:text-5xl lg:text-6xl">
              Discover our
              <span className="block italic text-[#A88957]">
                journey and purpose.
              </span>
            </h1>

            <nav
              ref={linksRef}
              aria-label="Main navigation"
              className="border-t border-[#183C32]/15"
            >
              {navigation.map((item, index) => {
                const active = pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    data-menu-link
                    tabIndex={isOpen ? 0 : -1}
                    aria-current={active ? 'page' : undefined}
                    onClick={() => setIsOpen(false)}
                    className={`group flex items-center gap-5 border-b border-[#183C32]/15 py-4 transition-colors sm:py-5 ${
                      active
                        ? 'text-[#A88957]'
                        : 'text-[#183C32] hover:text-[#A88957]'
                    }`}
                  >
                    <span className="w-7 text-[10px] font-medium tracking-widest text-[#A88957]">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <span className="font-serif text-2xl font-medium sm:text-3xl lg:text-4xl">
                      {item.label}
                    </span>

                    <span className="ml-auto text-xl opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                      ↗
                    </span>
                  </Link>
                );
              })}
            </nav>
          </section>

          {/* CONTACT PANEL */}
          <aside
            ref={infoRef}
            className="relative overflow-hidden rounded-[1.75rem] bg-[#183C32] p-7 text-[#F7F4EC] shadow-[0_25px_70px_rgba(24,60,50,0.14)] sm:p-10 lg:p-12"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-[#D2AD70]/20" />
            <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border border-[#D2AD70]/15" />

            <div className="relative">
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#D2AD70]">
                Let's connect
              </span>

              <h2 className="mt-7 max-w-sm font-serif text-4xl leading-tight sm:text-5xl">
                Every connection
                <span className="block italic text-[#D2AD70]">
                  makes a difference.
                </span>
              </h2>

              <p className="mt-5 max-w-sm text-sm leading-7 text-white/70">
                We welcome conversations, partnerships and people who share
                our commitment to creating meaningful change.
              </p>

              <div className="mt-10 space-y-6 border-t border-white/15 pt-8">
                <div>
                  <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.25em] text-[#D2AD70]">
                    Email
                  </p>
                  <a
                    href="mailto:info@ceciliakiogorafoundation.org"
                    tabIndex={isOpen ? 0 : -1}
                    className="break-all text-sm transition-colors hover:text-[#D2AD70] sm:text-base"
                  >
                    info@ceciliakiogorafoundation.org
                  </a>
                </div>

                <div>
                  <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.25em] text-[#D2AD70]">
                    Phone
                  </p>
                  <a
                    href="tel:0119009000"
                    tabIndex={isOpen ? 0 : -1}
                    className="text-sm transition-colors hover:text-[#D2AD70] sm:text-base"
                  >
                    (+254) 0119009000
                  </a>
                </div>

                <div>
                  <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.25em] text-[#D2AD70]">
                    Find us
                  </p>
                  <p className="text-sm leading-7 text-white/75">
                    Spurmall, off Thika Superhighway,
                    First Floor F29,
                    Nairobi, Kenya.
                  </p>
                </div>
              </div>

              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                tabIndex={isOpen ? 0 : -1}
                className="mt-9 inline-flex items-center gap-4 border-b border-[#D2AD70] pb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E8D1A8] transition-all hover:gap-6"
              >
                Get in touch
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </aside>
        </main>

        {/* FOOTER */}
        <footer className="flex flex-col gap-3 border-t border-[#183C32]/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#A88957]">
            Empowering communities · Transforming lives
          </p>

          <p className="text-[10px] text-[#183C32]/50">
            The Cecilia Kiogora Foundation
          </p>
        </footer>
      </div>
    </div>
  );
}
