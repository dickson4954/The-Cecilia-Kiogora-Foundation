'use client';

import { useEffect } from 'react';
import { setupCardSlider } from './utils/cardAnimation';
import Partners from './components/Partners';
import Image from 'next/image';

export default function Home() {
  useEffect(() => {
    return setupCardSlider();
  }, []);

  return (
    <div className="homepage">
      <div className="slider-container">
        <div className="slider-scene">
          <div className="slider">
            <div className="card">
              <Image src="/image.webp" alt="The Cecilia Kiogora Foundation" />
              <div className="copy">
                <h1>EST 2025</h1>
              </div>
            </div>

            <div className="card">
              <Image src="/element-1775259360-1787774581362.jpg" alt="Foundation work" />
              <div className="copy">
                <h1>GROW</h1>
              </div>
            </div>

            <div className="card">
              <Image src="/element-1777100284-1787773015255.jpg" alt="Community" />
              <div className="copy">
                <h1>NURTURE</h1>
              </div>
            </div>

            <div className="card">
              <Image  src="/element-1055445307-1787774731627.jpg" alt="Impact" />
              <div className="copy">
                <h1>RISE</h1>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Partners />
    </div>
  );
}
