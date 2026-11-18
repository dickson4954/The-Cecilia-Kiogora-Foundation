"use client";
import { useRef, useEffect, useState, useCallback } from "react";
import { usePathname } from "next/navigation";
import { TransitionRouter, useTransitionRouter as useTransitionRouterHook } from "next-transition-router";
import gsap from "gsap";

const TRANSITION_PATHS = ["/whatwedo", "/volunteer"];

const shouldTransition = (from?: string, to?: string) =>
  [from, to].some((p) => p !== undefined && TRANSITION_PATHS.includes(p));

export default function TransitionProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const transitionRouter = useTransitionRouterHook();
  const svgRef = useRef<SVGSVGElement | null>(null);
  const pathsRef = useRef<SVGPathElement[]>([]);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const isNavigatingBackRef = useRef(false);

  const initializePaths = useCallback(() => {
    if (!svgRef.current) return;
    pathsRef.current = Array.from(svgRef.current.querySelectorAll('path'));

    pathsRef.current.forEach((path) => {
        const length = path.getTotalLength();
        path.style.strokeDasharray = length.toString();
        path.style.strokeDashoffset = length.toString();
    });
  }, []);

  useEffect(() => {
    initializePaths();
   }, [initializePaths]);

  // Intercept browser back/forward navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Only handle if not on homepage
      if (pathname === "/") return;

      // Alt + Left Arrow (Windows/Linux) or Command + Left Arrow (Mac)
      if ((event.altKey || event.metaKey) && event.key === 'ArrowLeft') {
        event.preventDefault();
        if (!isNavigatingBackRef.current) {
          isNavigatingBackRef.current = true;
          transitionRouter.back();
          setTimeout(() => {
            isNavigatingBackRef.current = false;
          }, 10);
        }
      }
      // Backspace (when not in an input field)
      if (event.key === 'Backspace' &&
          !['INPUT', 'TEXTAREA'].includes((event.target as HTMLElement).tagName) &&
          !(event.target as HTMLElement).isContentEditable) {
        event.preventDefault();
        if (!isNavigatingBackRef.current) {
          isNavigatingBackRef.current = true;
          transitionRouter.back();
          setTimeout(() => {
            isNavigatingBackRef.current = false;
          }, 10);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [transitionRouter, pathname]);

  useEffect(() => {
    initializePaths();
   }, [pathname, initializePaths]);

  return (
    <TransitionRouter auto
    
    leave={(next, from, to) => {
  if (!shouldTransition(from, to)) {
    next();
    return;
  }
  setIsTransitioning(true);
  const tl = gsap.timeline({ onComplete: next });

  if (pathsRef.current.length > 0) {
    pathsRef.current.forEach((path: SVGPathElement, index) => {
      if (path) {
        const length = path.getTotalLength();
        tl.fromTo(
          path,
          {
            strokeDashoffset: length,
            strokeWidth: 200,
          },
          {
            strokeDashoffset: 0,
            attr: { "stroke-width": 1500 },
            strokeWidth: 1500,
            duration: 2,
            ease: "power3.inOut",
            force3D: true,
          },
          index * 0.1,
        );
      }
    });
  } else {
    next();
  }

  return () => tl.kill();
  }}

enter={(next, from, to) => {
  if (!shouldTransition(from, to ?? pathname)) {
    next();
    return;
  }

  const tl = gsap.timeline({ 
    onComplete: () => {
      setIsTransitioning(false);
      next();
    }
  });

  if (pathsRef.current.length > 0) {
    pathsRef.current.forEach((path: SVGPathElement, index) => {
      if (path) {
        const length = path.getTotalLength();

        tl.fromTo(
          path,
          {
            strokeDashoffset: 0,
            strokeWidth: 1500,
          },
          {
            strokeDashoffset: -length,
            strokeWidth: 200,
            duration: 2,
            ease: "power3.inOut",
            force3D: true,
          },
          index * 0.1,
        );
      }
    });
  } else {
    setIsTransitioning(false);
    next();
  }

  return () => tl.kill();
  }}>

      <div className={`transition-svg ${isTransitioning ? 'opacity-100' : 'opacity-0'}`}> 
        <svg aria-hidden="true"
          ref={svgRef}
          viewBox="0 0 2453 2535"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
           <path
  d="M227.549 1818.76C227.549 1818.76 406.016 2207.75 569.049 2130.26C843.431 1999.85 -264.104 1002.3 227.549 876.262C552.918 792.849 773.647 2456.11 1342.05 2130.26C1885.43 1818.76 14.9644 455.772 760.548 137.262C1342.05 -111.152 1663.5 2266.35 2209.55 1972.76C2755.6 1679.18 1536.63 384.467 1826.55 137.262C2013.5 -22.1463 2209.55 381.262 2209.55 381.262"
  stroke="var(--transition-stroke-1)"
  strokeWidth="200"
  strokeLinecap="round"
/>

 <path
  d="M1661.28 2255.51C1661.28 2255.51 2311.09 1960.37 2111.78 1817.01C1944.47 1696.67 718.456 2870.17 499.781 2255.51C308.969 1719.17 2457.51 1613.83 2111.78 963.512C1766.05 313.198 427.949 2195.17 132.281 1455.51C-155.219 736.292 2014.78 891.514 1708.78 252.012C1437.81 -314.29 369.471 909.169 132.281 566.512C18.1772 401.672 244.781 193.012 244.781 193.012"
  stroke="var(--transition-stroke-2)"
  strokeWidth="200"
  strokeLinecap="round"
/>
        </svg>
      </div>
      <main className="min-h-screen">{children}</main>
    </TransitionRouter>
  );
}



