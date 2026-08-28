'use client';

import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';

export default function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    const syncScrollLock = () => {
      const root = document.documentElement;
      if (root.classList.contains('home-lock')) {
        lenis.stop();
        lenis.scrollTo(0, { immediate: true });
      } else if (root.classList.contains('menu-lock')) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    syncScrollLock();
    const observer = new MutationObserver(syncScrollLock);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      observer.disconnect();
      lenis.destroy();
    };
  }, []);

  return null;
}
