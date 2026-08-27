import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';

gsap.registerPlugin(CustomEase);
CustomEase.create('cubic', '0.83, 0, 0.17, 1');

export let isAnimating = false;

const ease = (t: number): number => t * (2 - t);

const getStackConfig = () => {
  const mobile = window.innerWidth < 768;
  return {
    yBase: mobile ? -10 : -16,
    yStep: mobile ? 16 : 18,
    zStep: mobile ? 52 : 28,
    scaleStep: mobile ? 0.07 : 0.04,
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
  const { yBase, yStep, zStep, scaleStep } = getStackConfig();

  gsap.to(cards, {
    xPercent: -50,
    yPercent: -50,
    x: 0,
    y: (i: number) => `${yBase + yStep * i}%`,
    z: (i: number) => zStep * i,
    scale: (i: number) => 1 - (cards.length - 1 - i) * scaleStep,
    rotationX: (i: number) => (cards.length - 1 - i) * 2,
    zIndex: (i: number) => i,
    transformOrigin: '50% 100%',
    force3D: true,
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

  const lastCard = cards[cards.length - 1];
  const nextCard = cards[cards.length - 2];

  gsap.to(lastCard.querySelectorAll('h1 span'), {
    y: 200,
    duration: 0.75,
    ease: 'cubic',
  });

  gsap.to(lastCard, {
    y: '+=150%',
    duration: 0.75,
    ease: 'cubic',
    onComplete: () => {
      slider.prepend(lastCard);
      initializeCards();
      gsap.set(lastCard.querySelectorAll('h1 span'), { y: -200 });

      window.setTimeout(() => {
        isAnimating = false;
      }, 1000);
    },
  });

  gsap.to(nextCard.querySelectorAll('h1 span'), {
    y: 0,
    duration: 1,
    ease: 'cubic',
    stagger: 0.05,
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
