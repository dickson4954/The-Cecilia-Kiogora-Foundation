'use client';

import Partners from './components/Partners';
import ReadOurStory from './components/ReadOurStory';
import ReadOurArticles from './components/ReadOurArticles';
import PageHero from './components/PageHero';
import Slider from './components/Slider';

export default function HomePageClient() {
  return (
    <div className="homepage">
      <div className="relative">
        <PageHero
          image="/Hero bg.webp"
          mobileImage="/Hero bg.webp"
          isFullHeight={true}
        />
        <div className="absolute inset-0">
          <Slider />
        </div>
      </div>

      <Partners />
      <ReadOurStory />
      <ReadOurArticles />
    </div>
  );
}
