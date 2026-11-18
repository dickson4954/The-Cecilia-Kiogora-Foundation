'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import Image from 'next/image';
import Link from 'next/link';

interface MenuProps {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
}

gsap.registerPlugin(SplitText);
export default function Menu({ isOpen, setIsOpen }: MenuProps){

    const menuRef = useRef<HTMLDivElement>(null);
    const logoRef = useRef<HTMLDivElement>(null);
    const navRef = useRef<HTMLDivElement>(null);
    const menuBgRef = useRef<SVGPathElement>(null);
    const menuBgSvgRef = useRef<SVGSVGElement>(null);
    const menuInfoItemsRef = useRef<HTMLDivElement>(null);
    const isMounted = useRef(false);

    useEffect(() => {
        const root = document.documentElement;
        if (isOpen) {
            root.classList.add('menu-lock');
        } else {
            root.classList.remove('menu-lock');
        }

        return () => {
            root.classList.remove('menu-lock');
        };
    }, [isOpen]);

    useEffect(() => {
        // Skip animation on initial mount
        if (!isMounted.current) {
            isMounted.current = true;
            return;
        }
        
        if (isOpen) {
            if (menuBgSvgRef.current) {
                const svgWidth = menuBgSvgRef.current.viewBox.baseVal.width;
                const svgHeight = menuBgSvgRef.current.viewBox.baseVal.height;
                const svgCenterX = svgWidth / 2;

                const OPEN_HIDDEN = `M${svgWidth},0 Q${svgCenterX},0 0,0 L0,0 Q${svgCenterX},0 ${svgWidth},0 Z`;
                const OPEN_BULGE = `M${svgWidth},1000 Q${svgCenterX},1500 0,1000 L0,0 Q${svgCenterX},0 ${svgWidth},0 Z`;
                const OPEN_FULL = `M${svgWidth},${svgHeight} Q${svgCenterX},${svgHeight} 0,${svgHeight} L0,0 Q${svgCenterX},0 ${svgWidth},0 Z`;

                const menuBg = menuBgRef.current;
                const menuInfoItems = menuInfoItemsRef.current;
                const menuLinks = navRef.current ? Array.from(navRef.current.querySelectorAll('a')) : [];

                gsap.set(menuBg, { attr: { d: OPEN_HIDDEN } });

                const splits: SplitText[] = [];
                menuLinks.forEach((link) => {
                    const split = new SplitText(link, { type: 'chars', charsClass: 'char' });
                    splits.push(split);
                    gsap.set(split.chars, { opacity: 0, x: '750%' });
                });

                if (menuInfoItems) {
                    gsap.set(menuInfoItems, { opacity: 0, y: 100 });
                }

                const tl = gsap.timeline();

                tl.to(menuBg, {
                    duration: 1,
                    attr: { d: OPEN_BULGE },
                    ease: "power4.in",
                }).to(menuBg, { duration: 1, attr: { d: OPEN_FULL }, ease: "power4.out" })
                .to(logoRef.current, { duration: 0.5, opacity: 1, ease: "none" }, "-=1.5")
                .to(navRef.current, { duration: 0.5, opacity: 1, ease: "none" }, "-=1.5");

                if (menuInfoItems) {
                    tl.to(menuInfoItems, {
                        duration: 1,
                        opacity: 1,
                        y: 0,
                        ease: "power3.out",
                        stagger: 0.1,
                    }, "-=0.5");
                }

                const menuLinksChars = splits.flatMap((s) => s.chars);

                tl.to(
                    menuLinksChars,
                    {
                        duration: 1.5,
                        x: "0%",
                        ease: "elastic.out(1, 0.25)",
                        stagger: 0.05,
                    },
                    1,
                );

                tl.to(
                    menuLinksChars,
                    {
                        duration: 1,
                        opacity: 1,
                        ease: "power2.out",
                        stagger: 0.05,
                    },
                    1,
                );
            }
        } else {
            if (menuBgSvgRef.current) {
                const svgWidth = menuBgSvgRef.current.viewBox.baseVal.width;
                const svgHeight = menuBgSvgRef.current.viewBox.baseVal.height;
                const svgCenterX = svgWidth / 2;

                const CLOSE_BULGE = `M${svgWidth},1000 Q${svgCenterX},700 0,1000 L0,${svgHeight} L${svgWidth},${svgHeight} Z`;
                const CLOSE_HIDDEN = `M${svgWidth},${svgHeight} Q${svgCenterX},${svgHeight} 0,${svgHeight} L0,${svgHeight} L${svgWidth},${svgHeight} Z`;

                const menuBg = menuBgRef.current;
                const menuInfoItems = menuInfoItemsRef.current;
                const menuLinks = navRef.current ? Array.from(navRef.current.querySelectorAll('a')) : [];

                const splits: SplitText[] = [];
                menuLinks.forEach((link) => {
                    const split = new SplitText(link, { type: 'chars', charsClass: 'char' });
                    splits.push(split);
                });

                const menuLinksChars = splits.flatMap((s) => s.chars);

                const tl = gsap.timeline({
                    onComplete: () => {
                        if (menuRef.current) {
                            menuRef.current.classList.remove("is-open");
                        }
                        gsap.set(menuBg, { attr: { d: CLOSE_HIDDEN } });
                        menuLinks.forEach((link) => {
                            gsap.set(link, { opacity: 1 });
                        });
                        if (menuInfoItemsRef.current) {
                            gsap.set(menuInfoItemsRef.current, { opacity: 0, y: 100 });
                        }
                    }
                });

                tl.to(menuBg, {
                    duration: 1,
                    attr: { d: CLOSE_BULGE },
                    ease: "power3.in",
                }).to(menuBg, { duration: 1, attr: { d: CLOSE_HIDDEN }, ease: "power3.out" })
                .to(logoRef.current, { duration: 0.5, opacity: 0, ease: "power2.out" }, 0)
                .to(menuLinksChars, {
                    duration: 1,
                    opacity: 0,
                    x: "-750%",
                    ease: "power2.in",
                }, 0)
                .to(menuInfoItems, {
                    duration: 1,
                    opacity: 0,
                    y: 100,
                    ease: "power2.out",
                }, 0);
            }
        }
    }, [isOpen]);

return (
    <div>
        <div ref={menuRef} aria-hidden={!isOpen} inert={!isOpen} className={`menu fixed h-[calc(100dvh-2.5rem)] sm:h-[calc(100dvh-4rem)] md:h-[calc(100dvh-5rem)] w-full p-[0.75rem] sm:p-[1.5rem] md:p-[2rem] flex flex-col justify-between text-black z-[100] ${isOpen ? 'pointer-events-all opacity-100' : 'pointer-events-none opacity-0'}`}>
            <div className="flex justify-between items-start w-full">
                <div ref={logoRef} className="logo w-[3.5rem] sm:w-[5rem] md:w-[6rem] p-0.5 mb-6 sm:mb-10 md:mb-4 opacity-0 self-start">
                    <Link href="/" onClick={() => setIsOpen(false)}>
                        <Image
                            src="/mainlogo.webp"
                            alt="The Cecilia Kiogora Foundation Logo"
                            width={120}
                            height={120}
                            className="w-[120px] h-[120px] object-contain"
                        />
                    </Link>
                </div>
            </div>
            <nav ref={navRef} aria-label="Primary navigation" className="menu-links flex-1 flex flex-col justify-start items-start sm:items-center text-[clamp(2.5rem,10vw,3.5rem)] sm:text-[clamp(2rem,4vw,3rem)] md:text-[clamp(1.5rem,2.5vw,2rem)] leading-[1.1] w-full opacity-0">
                <Link href="/" onClick={() => setIsOpen(false)} className="font-bold hover:opacity-70 transition-opacity mb-1 relative"> home</Link>
                <Link href="/aboutus" onClick={() => setIsOpen(false)} className="font-bold hover:opacity-70 transition-opacity mb-1">about us</Link>
                <Link href="/contact" onClick={() => setIsOpen(false)} className="font-bold hover:opacity-70 transition-opacity mb-1">contact</Link>
                <Link href="/biography" onClick={() => setIsOpen(false)} className="font-bold hover:opacity-70 transition-opacity mb-1">biography</Link>
                <Link href="/whatwedo" onClick={() => setIsOpen(false)} className="font-bold hover:opacity-70 transition-opacity mb-1 relative">what we do</Link>
                <Link href="/ourteam" onClick={() => setIsOpen(false)} className="font-bold hover:opacity-70 transition-opacity">our team</Link>
          
            </nav>
            <div ref={menuInfoItemsRef} className="menu-info text-left w-full pb-2 sm:pb-3 md:pb-1 opacity-0 self-start">
                <p className="text-lg sm:text-5xl md:text-sm text-[#0B5A36] font-bold mb-1 uppercase tracking-wider">GET IN TOUCH</p>
                <p className="text-lg sm:text-5xl md:text-sm font-bold hover:opacity-70 transition-opacity w-full break-words">info@ceciliakiogorafoundation.org</p>
                <p className="text-lg sm:text-5xl md:text-sm font-bold hover:opacity-70 transition-opacity w-full break-words">(+254) 0119009000</p>
                <p className="text-sm hover:opacity-70 transition-opacity mt-1 w-full break-words">Spurmall, off Thika Superhighway, First Floor F29, Nairobi, Kenya</p>


            </div>

            <Link
                href="/cancer-care"
                onClick={() => setIsOpen(false)}
                className="group w-full mt-auto flex items-center gap-3 rounded-xl bg-white shadow-md overflow-hidden hover:shadow-lg transition-shadow self-start"
            >
                <div className="relative w-20 h-20 flex-shrink-0">
                    <Image
                        src="/Events we attend.webp"
                        alt="Events"
                        fill
                        className="object-cover"
                        sizes="80px"
                    />
                </div>
                <div className="py-3 pr-3">
                    <p className="text-base font-bold text-black">Upcoming Event</p>
                    <p className="text-xs text-gray-600">Cancer awareness walks &amp; community events</p>
                </div>
            </Link>
            <svg aria-hidden="true" ref={menuBgSvgRef} className="absolute top-0 left-0 w-full h-full pointer-events-none z-[-1]" viewBox="0 0 100 2000" preserveAspectRatio="none">
                <path ref={menuBgRef} id="menu-path" fill="#FFFFFF" d="M100,2000 L0,2000 L0,0 L100,0 Z"/>
            </svg>
        </div>
    </div>
)

}
