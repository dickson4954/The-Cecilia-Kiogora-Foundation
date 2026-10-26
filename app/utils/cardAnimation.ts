import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';

gsap.registerPlugin(CustomEase);
CustomEase.create('cubic', '0.83, 0, 0.17, 1');

export let isAnimating = false;

const ease = (t: number): number => t * (2 - t);

const getStackConfig = () => {
  const mobile = window.innerWidth < 768;
  return {
    yBase: mobile ? -12 : -18,
    yStep: mobile ? 12 : 17,
    zStep: mobile ? 45 : 32,
    scaleStep: mobile ? 0.06 : 0.05,
    tilt: mobile ? 2 : 3,
  };
};

const stackPropsForIndex = (i: number, total: number) => {
  const { yBase, yStep, zStep, scaleStep, tilt } = getStackConfig();
  return {
    xPercent: -50,
    yPercent: -50,
    x: 0,
    y: `${yBase + yStep * i}%`,
    z: zStep * i,
    scale: 1 - (total - 1 - i) * scaleStep,
    rotationX: (total - 1 - i) * tilt,
    zIndex: i,
    transformOrigin: '50% 100%',
    force3D: true,
  };
};

export const splitTextIntoSpans = (selector: string): void => {
  document.querySelectorAll(selector).forEach((element) => {
    if (element.querySelector('span')) return;

    const text = (element as HTMLElement).innerText;
    element.innerHTML = text
      .split('')
      .map((char) => (char === ' ' ? '&nbsp;' : `<span>${char}</span>`))
      .join('');
  });
};

const getSlider = (): HTMLElement | null => {
  return document.querySelector<HTMLElement>('.slider-container .slider');
};

const getCards = (): HTMLElement[] => {
  const slider = getSlider();
  if (!slider) return [];
  return Array.from(slider.querySelectorAll<HTMLElement>('.card'));
};

export const initializeCards = (): void => {
  const cards = getCards();
  if (!cards.length) return;

  gsap.to(cards, {
    ...stackPropsForIndex(0, cards.length),
    y: (i: number) => stackPropsForIndex(i, cards.length).y,
    z: (i: number) => stackPropsForIndex(i, cards.length).z,
    scale: (i: number) => stackPropsForIndex(i, cards.length).scale,
    rotationX: (i: number) => stackPropsForIndex(i, cards.length).rotationX,
    zIndex: (i: number) => i,
    duration: 1,
    ease: 'cubic',
    stagger: -0.1,
  });
};

const advanceSlider = (): void => {
  if (isAnimating) return;

  const slider = getSlider();
  const cards = getCards();
  if (!slider || cards.length < 2) return;

  isAnimating = true;

  // Disable pointer events during animation to prevent interruption
  slider.style.pointerEvents = 'none';

  const mobile = window.innerWidth < 768;
  const slideDuration = mobile ? 0.6 : 0.7;
  const stackDuration = mobile ? 0.7 : 0.9;
  const textDuration = mobile ? 0.6 : 0.75;

  const lastCard = cards[cards.length - 1];
  const nextCard = cards[cards.length - 2];

  gsap.to(lastCard.querySelectorAll('h1 span'), {
    y: 200,
    duration: textDuration,
    ease: 'cubic',
  });

  // Slide front card down (bottom-clipped). Never let it animate into the back.
  gsap.to(lastCard, {
    y: '+=130%',
    autoAlpha: 0,
    duration: slideDuration,
    ease: 'cubic',
    onStart: () => {
      // Immediately hide the card as it starts to slide
      gsap.set(lastCard, { autoAlpha: 0 });
    },
    onComplete: () => {
      // Hide before restacking so the recycle path is never visible
      gsap.set(lastCard, { autoAlpha: 0 });
      slider.prepend(lastCard);

      const stacked = getCards();
      const total = stacked.length;

      stacked.forEach((card, i) => {
        const props = stackPropsForIndex(i, total);

        if (card === lastCard) {
          // Snap straight to the back of the stack — no flight animation
          gsap.set(card, { ...props, autoAlpha: 1 });
        } else {
          gsap.to(card, {
            ...props,
            duration: stackDuration,
            ease: 'cubic',
          });
        }
      });

      gsap.set(lastCard.querySelectorAll('h1 span'), { y: -200 });

      window.setTimeout(() => {
        isAnimating = false;
        slider.style.pointerEvents = 'auto';
      }, stackDuration * 1000 + 50);
    },
  });

  gsap.to(nextCard.querySelectorAll('h1 span'), {
    y: 0,
    duration: mobile ? 0.8 : 1,
    ease: 'cubic',
    stagger: mobile ? 0.03 : 0.05,
  });
};

export const setupCardSlider = (): (() => void) => {
  splitTextIntoSpans('.slider-container .copy h1');

  gsap.set('.slider-container .copy h1 span', { y: -200 });
  gsap.set('.slider-container .card:last-child .copy h1 span', { y: 0 });

  initializeCards();

  const slider = getSlider();
  let touchStartY = 0;

  const onWheel = (event: WheelEvent) => {
    if (event.deltaY > 8) advanceSlider();
  };

  const onTouchStart = (event: TouchEvent) => {
    touchStartY = event.touches[0].clientY;
  };

  const onTouchEnd = (event: TouchEvent) => {
    const deltaY = event.changedTouches[0].clientY - touchStartY;
    if (Math.abs(deltaY) > 36) advanceSlider();
  };

  slider?.addEventListener('click', advanceSlider);
  slider?.addEventListener('wheel', onWheel, { passive: true });
  slider?.addEventListener('touchstart', onTouchStart, { passive: true });
  slider?.addEventListener('touchend', onTouchEnd);

  let autoplay = window.setInterval(advanceSlider, 3800);
  const stopAutoplay = () => window.clearInterval(autoplay);
  const startAutoplay = () => {
    stopAutoplay();
    autoplay = window.setInterval(advanceSlider, 3800);
  };

  slider?.addEventListener('mouseenter', stopAutoplay);
  slider?.addEventListener('mouseleave', startAutoplay);
  window.addEventListener('resize', initializeCards);

  return () => {
    stopAutoplay();
    slider?.removeEventListener('click', advanceSlider);
    slider?.removeEventListener('wheel', onWheel);
    slider?.removeEventListener('touchstart', onTouchStart);
    slider?.removeEventListener('touchend', onTouchEnd);
    slider?.removeEventListener('mouseenter', stopAutoplay);
    slider?.removeEventListener('mouseleave', startAutoplay);
    window.removeEventListener('resize', initializeCards);
    isAnimating = false;
  };
};

export { ease };
