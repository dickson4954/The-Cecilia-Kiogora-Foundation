'use client';

import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';

interface MenuProps {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
}

gsap.registerPlugin(SplitText);
export default function menu({ isOpen, setIsOpen }: MenuProps){
    const [isAnimating, setIsAnimating] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    const logoRef = useRef<HTMLDivElement>(null);
    const navRef = useRef<HTMLDivElement>(null);
    const menuBgRef = useRef<SVGPathElement>(null);
    const menuBgSvgRef = useRef<SVGSVGElement>(null);
    const menuInfoItemsRef = useRef<HTMLDivElement>(null);
    const isMounted = useRef(false);

    const openMenu = () => {
        setIsAnimating(true);
        if (menuRef.current) {
            menuRef.current.classList.add("is-open");
        }
    };

    const closeMenu = () => {
        setIsAnimating(true);
    };

    useEffect(() => {
        // Skip animation on initial mount
        if (!isMounted.current) {
            isMounted.current = true;
            return;
        }
        
        if (isOpen) {
            // Add your GSAP animations for opening the menu
            gsap.to(menuRef.current, { });
            gsap.to(logoRef.current, { });
            gsap.to(navRef.current, { });

            if (menuBgSvgRef.current) {
                const svgWidth = menuBgSvgRef.current.viewBox.baseVal.width;
                const svgHeight = menuBgSvgRef.current.viewBox.baseVal.height;
                const svgCenterX = svgWidth / 2;

                const OPEN_HIDDEN = `M${svgWidth},0 Q${svgCenterX},0 0,0 L0,0 L${svgWidth},0 Z`;
                const OPEN_BULGE = `M${svgWidth},345 Q${svgCenterX},620 0,345 L0,0 L${svgWidth},0 Z`;
                const OPEN_FULL = `M${svgWidth},${svgHeight} Q${svgCenterX},${svgHeight} 0,${svgHeight} L0,0 L${svgWidth},0 Z`;

                const CLOSE_START = `M${svgWidth},0 Q${svgCenterX},0 0,0 L0,${svgHeight} L${svgWidth},${svgHeight} Z`;
                const CLOSE_BULGE = `M${svgWidth},350 Q${svgCenterX},130 0,350 L0,${svgHeight} L${svgWidth},${svgHeight} Z`;
                const CLOSE_HIDDEN = `M${svgWidth},${svgHeight} Q${svgCenterX},${svgHeight} 0,${svgHeight} L0,${svgHeight} L${svgWidth},${svgHeight} Z`;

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

                const tl = gsap.timeline({
                    onComplete: () => {
                        setIsAnimating(false);
                    },
                });

                tl.to(menuBg, {
                    duration: 0.5,
                    attr: { d: OPEN_BULGE },
                    ease: "power4.in",
                }).to(menuBg, { duration: 0.5, attr: { d: OPEN_FULL }, ease: "power4.out" })
                .to(logoRef.current, { duration: 0.1, opacity: 1, ease: "none" }, "-=.75");

                if (menuInfoItems) {
                    tl.to(menuInfoItems, {
                        duration: 0.75,
                        opacity: 1,
                        y: 0,
                        ease: "power3.out",
                        stagger: 0.075,
                    }, "-=.35");
                }

                const menuLinksChars = splits.flatMap((s) => s.chars);

                tl.to(
                    menuLinksChars,
                    {
                        duration: 1.5,
                        x: "0%",
                        ease: "elastic.out(1, 0.25)",
                        stagger: 0.01,
                    },
                    0.45,
                );

                tl.to(
                    menuLinksChars,
                    {
                        duration: 0.75,
                        opacity: 1,
                        ease: "power2.out",
                        stagger: 0.01,
                    },
                    0.45,
                );
            }
        } else {
            if (menuBgSvgRef.current) {
                const svgWidth = menuBgSvgRef.current.viewBox.baseVal.width;
                const svgHeight = menuBgSvgRef.current.viewBox.baseVal.height;
                const svgCenterX = svgWidth / 2;

                const CLOSE_START = `M${svgWidth},0 Q${svgCenterX},0 0,0 L0,${svgHeight} L${svgWidth},${svgHeight} Z`;
                const CLOSE_BULGE = `M${svgWidth},350 Q${svgCenterX},130 0,350 L0,${svgHeight} L${svgWidth},${svgHeight} Z`;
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
                        setIsAnimating(false);
                    }
                });

                tl.to(menuBg, {
                    duration: 0.5,
                    attr: { d: CLOSE_BULGE },
                    ease: "power3.in",
                }).to(menuBg, { duration: 0.5, attr: { d: CLOSE_HIDDEN }, ease: "power3.out" })
                .to(logoRef.current, { duration: 0.3, opacity: 0, ease: "power2.out" }, 0)
                .to(menuLinksChars, {
                    duration: 0.3,
                    opacity: 0,
                    x: "-750%",
                    ease: "power2.in",
                }, 0)
                .to(menuInfoItems, {
                    duration: 0.3,
                    opacity: 0,
                    y: 100,
                    ease: "power2.out",
                }, 0);
            }
        }
    }, [isOpen]);

return (
    <div>
        <div ref={menuRef} className={`menu absolute h-[calc(100dvh-3rem)] w-full p-[1rem] sm:p-[2rem] flex flex-col justify-between items-start text-black z-10 ${isOpen ? 'pointer-events-all' : 'pointer-events-none'}`}>
            <div ref={logoRef} className="logo w-[4rem] sm:w-[5rem] p-0.5 text-base sm:text-lg mb-1">Logo</div>
            <nav ref={navRef} className="menu-links pointer-events-none flex-1 flex flex-col justify-start items-start sm:items-end text-[clamp(0.9rem,2.2vw,1.3rem)] sm:text-[clamp(1.3rem,3vw,2.5rem)] leading-[1.1] w-full">
                <a href="/work" className="font-bold hover:opacity-70 transition-opacity mb-0.5">Work</a>
                <a href="/solutions" className="font-bold hover:opacity-70 transition-opacity mb-0.5">Solutions</a>
                <a href="/about" className="font-bold hover:opacity-70 transition-opacity mb-0.5">About Us</a>
                <a href="/insights" className="font-bold hover:opacity-70 transition-opacity mb-0.5">Insights</a>
                <a href="/careers" className="font-bold hover:opacity-70 transition-opacity mb-0.5">Careers</a>
                <a href="/contact" className="font-bold hover:opacity-70 transition-opacity">Contact</a>
            </nav>
            <div ref={menuInfoItemsRef} className="menu-info text-left w-full pb-8 sm:pb-12">
                <p className="text-xs sm:text-sm text-purple-600 mb-1 uppercase tracking-wider">GET IN TOUCH</p>
                <p className="text-xs sm:text-sm font-bold hover:opacity-70 transition-opacity w-full">hello@ceciliakiogora.org</p>
                <p className="text-xs sm:text-sm font-bold hover:opacity-70 transition-opacity w-full">+254 700 000 000</p>
                <p className="text-xs sm:text-sm hover:opacity-70 transition-opacity mt-1 w-full">Nairobi, Kenya</p>
            </div>
            <svg ref={menuBgSvgRef} className="absolute top-0 left-0 w-full h-full pointer-events-none z-[-1]" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path ref={menuBgRef} id="menu-path" fill="white" d="M0 0 L100 0 L100 100 L0 100 Z"/>
            </svg>
        </div>
        <main>
        </main>
    </div>
)

}
