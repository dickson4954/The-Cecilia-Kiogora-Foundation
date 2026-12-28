import Image from 'next/image';
import Link from 'next/link';

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About the Foundation', href: '/aboutus' },
  { label: 'Our Founder', href: '/biography' },
  { label: 'What We Do', href: '/whatwedo' },
  { label: 'Our Team', href: '/ourteam' },
  { label: 'Our Stories', href: '/media' },
  { label: 'Contact', href: '/contact' },
];

const supportLinks = [
  { label: 'Become a Partner', href: '/partners' },
  { label: 'Become a Volunteer', href: '/volunteer' },
  { label: 'Apply for Support', href: '/foundation/apply-for-support' },
];

const legalLinks = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Cookie Policy', href: '/cookie' },
  { label: 'Terms of Service', href: '/terms' },
];

const socialLinks = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/people/The-Cecilia-Kiogora-Foundation/61589047565765/',
    icon: (
      <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.8-.1-1.7-.2-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V21h3.3Z" />
    ),
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/ceciliakiogorafoundation',
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.8" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
      </>
    ),
  },
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com/@the.cecilia.kiogo?_',
    icon: (
      <path d="M16.5 3c.3 2.2 1.6 3.5 3.5 3.7v3.2a8 8 0 0 1-3.5-.9v6.2a6 6 0 1 1-6-6c.4 0 .8 0 1.2.1v3.4a2.8 2.8 0 1 0 1.8 2.6V3h3Z" />
    ),
  },
];

function FooterLink({
  label,
  href,
}: {
  label: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="group flex w-fit items-center gap-2 text-[13px] leading-7 text-[#E8E7DE]/70 transition-colors duration-300 hover:text-[#D2AD70]"
    >
      <span>{label}</span>
      <span className="translate-x-[-4px] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
        ↗
      </span>
    </Link>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#183C32] text-[#F7F4EC]">

      {/* Decorative background details */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full border border-[#D2AD70]/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-[290px] w-[290px] rounded-full border border-[#D2AD70]/10"
      />

      <div className="relative mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">

        {/* Main footer introduction */}
        <div className="grid gap-12 border-b border-white/15 py-16 sm:py-20 lg:grid-cols-[1.3fr_0.7fr] lg:items-end lg:gap-20 lg:py-24">

          <div className="max-w-2xl">

            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-9 bg-[#D2AD70]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#D2AD70]">
                The Cecilia Kiogora Foundation
              </span>
            </div>

            <h2 className="font-serif text-4xl font-medium leading-[1.12] tracking-[-0.035em] text-[#F7F4EC] sm:text-5xl lg:text-6xl">
              Together, we can
              <span className="block italic text-[#D2AD70]">
                make a difference.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-7 text-[#E8E7DE]/65 sm:text-base">
              A shared commitment to compassion, empowerment and
              meaningful change can create a lasting impact in
              the lives of individuals and communities.
            </p>

          </div>

          <div className="flex flex-col items-start gap-5 lg:items-end">

            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D2AD70]">
              Be part of the mission
            </span>

            <Link
              href="/partners"
              className="group inline-flex min-h-[58px] items-center justify-center gap-8 border border-[#D2AD70] bg-[#D2AD70] px-7 text-[10px] font-semibold uppercase tracking-[0.17em] text-[#183C32] transition-all duration-300 hover:bg-transparent hover:text-[#F7F4EC]"
            >
              Become a Partner
              <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>

            <Link
              href="/volunteer"
              className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#F7F4EC]/70 transition-colors hover:text-[#D2AD70]"
            >
              Or become a volunteer ↗
            </Link>

          </div>
        </div>

        {/* Footer navigation */}
        <div className="grid grid-cols-1 gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_0.9fr] lg:gap-12 lg:py-20">

          {/* Foundation identity */}
          <div className="max-w-sm">

            <Link
              href="/"
              aria-label="Cecilia Kiogora Foundation homepage"
              className="inline-flex items-center gap-4"
            >
              <div className="relative flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-full bg-[#F7F4EC] p-2">
                <Image
                  src="/mainlogo.webp"
                  alt="Cecilia Kiogora Foundation"
                  width={120}
                  height={120}
                  className="h-full w-full object-contain"
                />
              </div>

              <div>
                <span className="block font-serif text-xl leading-tight text-[#F7F4EC]">
                  Cecilia Kiogora
                </span>
                <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.24em] text-[#D2AD70]">
                  Foundation
                </span>
              </div>
            </Link>

            <p className="mt-7 text-sm leading-7 text-[#E8E7DE]/60">
              Advancing a mission of compassion, opportunity and
              positive transformation through meaningful community
              engagement.
            </p>

            <div className="mt-8 flex items-center gap-3">

              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit our ${social.name} page`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[#F7F4EC]/75 transition-all duration-300 hover:border-[#D2AD70] hover:bg-[#D2AD70] hover:text-[#183C32]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-[17px] w-[17px]"
                    fill={social.name === 'Instagram' ? 'none' : 'currentColor'}
                    stroke={social.name === 'Instagram' ? 'currentColor' : 'none'}
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {social.icon}
                  </svg>
                </a>
              ))}

            </div>

          </div>

          {/* Quick links */}
          <div>
            <h3 className="mb-7 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D2AD70]">
              Explore
            </h3>

            <nav aria-label="Footer navigation" className="flex flex-col">
              {quickLinks.map((link) => (
                <FooterLink
                  key={link.href}
                  label={link.label}
                  href={link.href}
                />
              ))}
            </nav>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-7 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D2AD70]">
              Get involved
            </h3>

            <nav aria-label="Support links" className="flex flex-col">
              {supportLinks.map((link) => (
                <FooterLink
                  key={link.href}
                  label={link.label}
                  href={link.href}
                />
              ))}
            </nav>

            <div className="mt-9 border-t border-white/15 pt-6">
              <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#D2AD70]">
                Our purpose
              </span>
              <p className="mt-3 max-w-[220px] font-serif text-lg italic leading-relaxed text-[#F7F4EC]/85">
                Creating impact that reaches beyond today.
              </p>
            </div>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-7 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D2AD70]">
              Information
            </h3>

            <nav aria-label="Legal navigation" className="flex flex-col">
              {legalLinks.map((link) => (
                <FooterLink
                  key={link.href}
                  label={link.label}
                  href={link.href}
                />
              ))}
            </nav>
          </div>

        </div>

        {/* Bottom footer bar */}
        <div className="flex flex-col gap-5 border-t border-white/15 py-7 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">

          <p className="text-[10px] leading-6 tracking-wide text-[#E8E7DE]/55">
            © {new Date().getFullYear()} Cecilia Kiogora Foundation.
            {' '}All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[10px] text-[#E8E7DE]/55 sm:justify-end">

            <span>Website by</span>

            <a
              href="https://devsamsonkinyua.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#F7F4EC]/80 transition-colors hover:text-[#D2AD70]"
            >
              Dickson Murithi (Nkathawajr)
            </a>

            <span className="text-[#D2AD70]/50">·</span>

            <a
              href="https://github.com/Danielgitau34"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#F7F4EC]/80 transition-colors hover:text-[#D2AD70]"
            >
              GitHub
            </a>

          </div>

        </div>

      </div>
    </footer>
  );
}