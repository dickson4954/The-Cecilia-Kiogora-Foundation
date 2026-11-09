'use client';

import { useEffect } from 'react';
import { setupCardSlider } from './utils/cardAnimation';
import Partners from './components/Partners';
import ReadOurStory from './components/ReadOurStory';
import ReadOurArticles from './components/ReadOurArticles';
import PageHero from './components/PageHero';
import Image from 'next/image';

const cardImageSizes = '(max-width: 767px) 68vw, 520px';

export default function HomePageClient() {
  useEffect(() => {
    return setupCardSlider();
  }, []);

  return (
    <div className="homepage">
      <div className="relative">
        <PageHero
          title="The Cecilia Kiogora Foundation"
          subtitle="Making a difference in our community"
          image="/Hero bg.webp"
          mobileImage="/Hero bg.webp"
          isFullHeight={true}
        />
        <div className="absolute inset-0">
          <div className="slider-container">
            <div className="slider-scene">
              <div className="slider">
                <div className="card">
                  <Image
                    src="/image.webp"
                    alt="The Cecilia Kiogora Foundation"
                    fill
                    sizes={cardImageSizes}
                    className="object-cover"
                    loading="eager"
                    quality={75}
                  />
                  <div className="copy">
                    <h1>EST 2025</h1>
                  </div>
                </div>

                <div className="card">
                  <Image
                    src="/Cancer call.webp"
                    alt="Foundation work"
                    fill
                    sizes={cardImageSizes}
                    className="object-fit"
                    loading="eager"
                    quality={75}
                  />
                  <div className="copy">
                    <h1>GROW</h1>
                  </div>
                </div>

                <div className="card">
                  <Image
                    src="/Faith.png"
                    alt="Faith"
                    fill
                    sizes={cardImageSizes}
                    className="object-cover"
                    loading="eager"
                    quality={75}
                  />
                  <div className="copy">
                    <h1>FAITH</h1>
                  </div>
                </div>

                <div className="card">
                  <Image
                    src="/image.webp"
                    alt="Impact"
                    fill
                    sizes={cardImageSizes}
                    className="object-cover"
                    loading="eager"
                    fetchPriority="high"
                    quality={75}
                  />
                  <div className="copy">
                    <h1>RISE</h1>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Partners />
      <ReadOurStory />
      <ReadOurArticles />
    </div>
  );
}
