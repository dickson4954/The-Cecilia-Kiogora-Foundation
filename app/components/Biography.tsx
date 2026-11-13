'use client';

import { useState, useRef, useEffect } from 'react';
import PageHero from './PageHero';
import Image from'next/image';

export default function Biography() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [hasError, setHasError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handlePlay = async () => {
    const video = videoRef.current;
    if (!video) return;

    try {
      setHasError(false);
      await video.play();
      setIsPlaying(true);
    } catch (error) {
      console.error('Error playing video:', error);
      setHasError(true);
    }
  };

  const handlePause = () => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (isPlaying) {
      handlePause();
    } else {
      void handlePlay();
    }
  };

  const handleFullscreen = async () => {
    const container = containerRef.current;
    if (!container) return;

    try {
      if (!document.fullscreenElement) {
        await container.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch (error) {
      console.error('Fullscreen error:', error);
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  return (
    <div style={{ backgroundColor: '#F8F4E8' }}>
      <PageHero
        title="Biography"
        subtitle="In loving memory of Cecilia Kiogora - her legacy lives on"
        image="/Cecilia (Banner Landscape).webp"
        mobileImage="/Cecilia  mobile.webp"
      />

      <div className="container mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 mt-8 sm:mt-12">
          <div className="flex flex-col justify-center lg:order-first order-1">
            <div className="max-w-4xl">
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-black mb-4 sm:mb-6">
                The inspiring story and lasting legacy of Cecilia Kiogora (1975-2025).
              </p>
              <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 md:p-8">
                <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-black mb-3 sm:mb-4">In Loving Memory of Our Founder</h2>
                <p className="text-sm sm:text-base text-gray-800 mb-4">
                  Cecilia Kiogora was a passionate advocate for community development and social change. Her journey began with a simple vision: to create sustainable solutions for the challenges facing communities in Kenya and beyond.
                </p>
                <p className="text-sm sm:text-base text-gray-800 mb-4">
                  Though she is no longer with us, her legacy lives on through the foundation she established. She was married to <a href="https://kise.ac.ke/norman-kiogora/" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:text-blue-800 hover:underline">Norman Kiogora</a>, and together they were blessed with three children: Tim Kiogora, Mark Kiogora, and Gloria Kiogora. Her family continues to honor her memory by carrying forward her vision.
                </p>
                <p className="text-sm sm:text-base text-gray-800">
                  Through dedication, perseverance, and unwavering commitment, she transformed her vision into reality, establishing The Cecilia Kiogora Foundation as a beacon of hope and opportunity for countless individuals. Her spirit of service and compassion continues to inspire the foundation&rsquo;s work today.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center lg:order-last order-2">
            <div className="relative w-full max-w-md">
              <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-[1rem] rounded-bl-[1rem] overflow-hidden shadow-2xl">
                <Image
                  src="/cosmos 2.webp"
                  alt="Cecilia Kiogora"
                  width={500}
                  height={600}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 md:p-8">
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-black mb-3 sm:mb-4">Family</h2>
              <p className="text-sm sm:text-base text-gray-800 mb-6">
                Cecilia was married to Kiogora, her loving husband and partner in life. Together they built a beautiful family and shared a deep commitment to serving their community. They were blessed with three wonderful children: Tim Kiogora, Mark Kiogora, and Gloria Kiogora, who continue to carry forward their parents&apos; legacy of service and compassion.
              </p>
              <div className="flex flex-col items-center">
                <div className="relative w-full max-w-lg">
                  <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-[1rem] rounded-bl-[1rem] overflow-hidden shadow-2xl">
                    <Image
                      src="/Kiogora and Cecilia.webp"
                      alt="The Kiogora Family - Norman and Cecilia Kiogora"
                      width={600}
                      height={400}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <p className="mt-4 text-lg font-semibold text-black">Norman and Cecilia</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 px-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-black text-center mb-8">Our Children</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="flex flex-col items-center">
              <div className="relative w-full aspect-square max-w-xs h-[300px]">
                <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-tl-[2rem] rounded-br-[2rem] rounded-tr-[1rem] rounded-bl-[1rem] overflow-hidden shadow-xl h-full">
                  <Image
                    src="/image-1.webp"
                    alt="Tim Kiogora"
                    width={300}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <p className="mt-4 text-lg font-semibold text-black">Tim Kiogora</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="relative w-full aspect-square max-w-xs h-[300px]">
                <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-tl-[2rem] rounded-br-[2rem] rounded-tr-[1rem] rounded-bl-[1rem] overflow-hidden shadow-xl h-full">
                  <Image
                    src="/image-2.webp"
                    alt="Mark Kiogora"
                    width={300}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <p className="mt-4 text-lg font-semibold text-black">Mark Kiogora</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="relative w-full aspect-square max-w-xs h-[300px]">
                <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-tl-[2rem] rounded-br-[2rem] rounded-tr-[1rem] rounded-bl-[1rem] overflow-hidden shadow-xl h-full">
                  <Image
                    src="/Gloria Kiogora.jpg"
                    alt="Gloria Kiogora"
                    width={300}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <p className="mt-4 text-lg font-semibold text-black">Gloria Kiogora</p>
            </div>
          </div>
        </div>

        <div className="mt-12 px-4">
          <div className="flex flex-col items-center">
            <div className="relative w-full max-w-2xl">
              <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-[1rem] rounded-bl-[1rem] overflow-hidden shadow-2xl">
                <Image
                  src="/Kiogora and Cecilia.webp"
                  alt="The Kiogora Family"
                  width={800}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <p className="mt-4 text-lg font-semibold text-black">Norman and Cecilia</p>
          </div>
        </div>

        <div className="mt-16 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 md:p-8">
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-black mb-3 sm:mb-4">Golden Girls</h2>
              <p className="text-sm sm:text-base text-gray-800">
                The Golden Girls initiative represents Cecilia&apos;s commitment to empowering women and girls in the community. Through mentorship, education, and support programs, she has created opportunities for countless women to achieve their dreams and become leaders in their own right.
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-16 px-4">
          <div
            ref={containerRef}
            className="relative w-full max-w-2xl aspect-video bg-black rounded-xl overflow-hidden shadow-lg group"
          >
            <video
              ref={videoRef}
              className="w-full h-full object-cover"
              poster="/cosmos 2.webp"
              playsInline
              preload="metadata"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
              onError={() => {
                console.error('Video failed to load');
                setHasError(true);
              }}
            >
              <source src="/biography.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {!isPlaying && (
              <button
                type="button"
                onClick={() => void handlePlay()}
                className="absolute inset-0 flex items-center justify-center bg-black/35 hover:bg-black/45 transition-colors"
                aria-label="Play video"
              >
                <div className="text-center">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-black rounded-full flex items-center justify-center mx-auto mb-3 hover:bg-gray-800 transition-colors">
                    <svg aria-hidden="true" className="w-8 h-8 sm:w-10 sm:h-10 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                  <p className="text-sm sm:text-base text-white">
                    {hasError ? 'Video unavailable — try again' : 'Click to play video'}
                  </p>
                </div>
              </button>
            )}

            {isPlaying && (
              <div className="absolute inset-x-0 bottom-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-t from-black/70 to-transparent p-3 flex items-center justify-between">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="w-10 h-10 rounded-full bg-black/70 flex items-center justify-center hover:bg-black/90 transition-colors"
                  aria-label="Pause video"
                >
                  <svg aria-hidden="true" className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                  </svg>
                </button>

                <button
                  type="button"
                  onClick={() => void handleFullscreen()}
                  className="w-10 h-10 rounded-full bg-black/70 flex items-center justify-center hover:bg-black/90 transition-colors"
                  aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                >
                  <svg aria-hidden="true" className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    {isFullscreen ? (
                      <path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z" />
                    ) : (
                      <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z" />
                    )}
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
