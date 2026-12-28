
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavbarProps {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
}

const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About us', href: '/aboutus' },
    { label: 'Biography', href: '/biography' },
    { label: 'What we do', href: '/whatwedo' },
    { label: 'Contact', href: '/contact' },
];

export default function Navbar({ isOpen, setIsOpen }: NavbarProps) {
    const pathname = usePathname();

    const isActive = (href: string) => {
        if (href === '/') return pathname === '/';
        return pathname === href || pathname.startsWith(`${href}/`);
    };

    return (
        <header className="fixed inset-x-0 top-0 z-[150] flex justify-center px-3 pt-4 sm:px-5 sm:pt-5 lg:pt-6 pointer-events-none">

            {/* Floating navigation capsule */}
            <div
                className="
                    pointer-events-auto
                    relative
                    flex
                    h-[72px]
                    w-full
                    max-w-[1240px]
                    items-center
                    justify-between
                    rounded-full
                    border
                    border-[#D2AD70]/30
                    bg-[#F7F4EC]/90
                    px-4
                    shadow-[0_8px_35px_rgba(24,60,50,0.10)]
                    backdrop-blur-2xl
                    transition-all
                    duration-500
                    sm:h-[80px]
                    sm:px-6
                    lg:px-8
                "
            >

                {/* Logo */}
                <Link
                    href="/"
                    aria-label="The Cecilia Kiogora Foundation home"
                    onClick={() => setIsOpen(false)}
                    className="relative z-10 flex shrink-0 items-center"
                >
                    <Image
                        src="/mainlogo.webp"
                        alt="The Cecilia Kiogora Foundation"
                        width={120}
                        height={120}
                        priority
                        className="
                            h-[55px]
                            w-[55px]
                            object-contain
                            sm:h-[65px]
                            sm:w-[65px]
                        "
                    />
                </Link>

                {/* Desktop navigation */}
                <nav
                    aria-label="Main navigation"
                    className="
                        absolute
                        left-1/2
                        hidden
                        -translate-x-1/2
                        items-center
                        gap-5
                        xl:flex
                        2xl:gap-7
                    "
                >
                    {navLinks.map((item) => {
                        const active = isActive(item.href);

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                aria-current={active ? 'page' : undefined}
                                className={`
                                    group relative whitespace-nowrap
                                    py-2 text-[13px] font-medium
                                    tracking-[0.015em]
                                    transition-colors duration-300
                                    2xl:text-sm
                                    ${active
                                        ? 'text-[#183C32]'
                                        : 'text-[#555B53] hover:text-[#183C32]'
                                    }
                                `}
                            >
                                {item.label}

                                <span
                                    className={`
                                        absolute -bottom-0.5 left-0
                                        h-[2px] rounded-full
                                        bg-[#D2AD70]
                                        transition-all duration-300
                                        ${active
                                            ? 'w-full'
                                            : 'w-0 group-hover:w-full'
                                        }
                                    `}
                                />
                            </Link>
                        );
                    })}
                </nav>

                {/* Right actions */}
                <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">

                    {/* Donate action */}
                    {!isOpen && (
                        <Link
                            href="/donate"
                            className="
                                group
                                inline-flex
                                h-10
                                items-center
                                justify-center
                                gap-2
                                rounded-full
                                bg-[#183C32]
                                px-4
                                text-[12px]
                                font-semibold
                                tracking-wide
                                text-[#F7F4EC]
                                transition-all
                                duration-300
                                hover:bg-[#245744]
                                hover:shadow-[0_5px_18px_rgba(24,60,50,0.20)]
                                sm:h-11
                                sm:px-6
                                sm:text-sm
                            "
                        >
                            <span>Donate</span>

                            <svg
                                aria-hidden="true"
                                width="15"
                                height="15"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="#D2AD70"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="transition-transform duration-300 group-hover:translate-x-1"
                            >
                                <path d="M5 12h14" />
                                <path d="m12 5 7 7-7 7" />
                            </svg>
                        </Link>
                    )}

                    {/* Menu toggle */}
                    <button
                        type="button"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                        aria-expanded={isOpen}
                        className={`
                            group
                            flex
                            h-10
                            w-10
                            shrink-0
                            items-center
                            justify-center
                            rounded-full
                            border
                            transition-all
                            duration-300
                            sm:h-11
                            sm:w-11
                            ${isOpen
                                ? 'border-[#183C32] bg-[#183C32] text-[#F7F4EC]'
                                : 'border-[#D2AD70]/50 bg-[#EDE9DE] text-[#183C32] hover:border-[#D2AD70] hover:bg-[#D2AD70]/25'
                            }
                        `}
                    >
                        {isOpen ? (
                            <svg
                                aria-hidden="true"
                                width="21"
                                height="21"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                strokeLinecap="round"
                            >
                                <path d="M6 6l12 12M18 6L6 18" />
                            </svg>
                        ) : (
                            <svg
                                aria-hidden="true"
                                width="21"
                                height="21"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                strokeLinecap="round"
                            >
                                <path d="M4 7h16" />
                                <path d="M4 12h16" />
                                <path d="M4 17h16" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>
        </header>
    );
}
