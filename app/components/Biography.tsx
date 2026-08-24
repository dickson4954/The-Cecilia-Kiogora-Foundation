'use client';

import { useState, useRef, useEffect } from 'react';

export default function Biography() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [volume, setVolume] = useState(1);
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);

  const handlePlay = async () => {
    if (videoRef.current) {
      try {
        // Play the video first
        await videoRef.current.play();
        setIsPlaying(true);

        // Request fullscreen on play
        if (containerRef.current && document.fullscreenEnabled) {
          await containerRef.current.requestFullscreen();
          setIsFullscreen(true);
        }

        // Auto-rotate to landscape on mobile
        if (screen.orientation && (screen.orientation as any).lock) {
          try {
            await (screen.orientation as any).lock('landscape');
          } catch (e) {
            console.log('Screen orientation lock not supported or denied');
          }
        }

        // Set up audio context for volume boost after video starts
        if (!audioContextRef.current) {
          audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
          sourceRef.current = audioContextRef.current.createMediaElementSource(videoRef.current);
          gainNodeRef.current = audioContextRef.current.createGain();
          sourceRef.current.connect(gainNodeRef.current);
          gainNodeRef.current.connect(audioContextRef.current.destination);
          gainNodeRef.current.gain.value = 1.5; // 150% volume
        }
      } catch (error) {
        console.error('Error playing video:', error);
      }
    }
  };

  const handlePause = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
      
      // Exit fullscreen on pause
      if (document.fullscreenElement) {
        document.exitFullscreen();
        setIsFullscreen(false);
      }

      // Unlock screen orientation
      if (screen.orientation && (screen.orientation as any).unlock) {
        (screen.orientation as any).unlock();
      }
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (videoRef.current) {
      videoRef.current.volume = Math.min(newVolume, 1); // Cap at 1 for the video element
      if (gainNodeRef.current) {
        gainNodeRef.current.gain.value = newVolume * 1.5; // Boost to 150%
      }
    }
  };

  const handleFullscreen = async () => {
    if (containerRef.current) {
      if (!isFullscreen) {
        await containerRef.current.requestFullscreen();
        setIsFullscreen(true);
      } else {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      // Cleanup audio context
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  return (
    <div className="container mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16 lg:py-20" style={{ backgroundColor: '#F8F4E8' }}>
      <h1 className="text-2xl text-center sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-black mb-3 sm:mb-4 md:mb-6 lg:mb-8">
        Biography
      </h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 mt-8 sm:mt-12">
        {/* Left Side - Text Content */}
        <div className="flex flex-col justify-center lg:order-first order-1">
          <div className="max-w-4xl">
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-black mb-4 sm:mb-6">
              The inspiring story of Cecilia Kiogora.
            </p>
            <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 md:p-8">
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-black mb-3 sm:mb-4">Our Founder</h2>
              <p className="text-sm sm:text-base text-gray-800 mb-4">
                Cecilia Kiogora is a passionate advocate for community development and social change. Her journey began with a simple vision: to create sustainable solutions for the challenges facing communities in Kenya and beyond.
              </p>
              <p className="text-sm sm:text-base text-gray-800">
                Through dedication, perseverance, and unwavering commitment, she has transformed this vision into reality, establishing The Cecilia Kiogora Foundation as a beacon of hope and opportunity for countless individuals.
              </p>
            </div>
          </div>
        </div>
        
        {/* Right Side - Image Card */}
        <div className="flex items-center justify-center lg:order-last order-2">
          <div className="relative w-full max-w-md">
            {/* Main Card with Irregular Shape */}
            <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-[1rem] rounded-bl-[1rem] overflow-hidden shadow-2xl">
              {/* Founder Image */}
              <img 
                src="/cosmos 2.webp" 
                alt="Cecilia Kiogora" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
      
      {/* Video Card - Centered at bottom with reduced size */}
      <div className="flex justify-center mt-16 px-4">
        <div 
          ref={containerRef}
          className="relative w-full max-w-2xl aspect-video bg-gray-200 rounded-xl overflow-hidden shadow-lg"
        >
          {!isPlaying ? (
            <div 
              className="absolute inset-0 flex items-center justify-center bg-gray-300 cursor-pointer"
              onClick={handlePlay}
            >
              <div className="text-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-black rounded-full flex items-center justify-center mx-auto mb-4 hover:bg-gray-800 transition-colors">
                  <svg className="w-8 h-8 sm:w-10 sm:h-10 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </div>
                <p className="text-sm sm:text-base text-gray-600">Click to play video</p>
                <p className="text-xs text-gray-500 mt-2">Auto-rotates to landscape on mobile</p>
              </div>
            </div>
          ) : (
            <>
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                poster="/cosmos 2.webp"
                onPlay={() => setIsPlaying(true)}
                onPause={handlePause}
                onEnded={handlePause}
                onError={() => console.error('Video failed to load')}
              >
                <source src="/WhatsApp Video 2026-08-24 at 11.20.56 PM.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              
              {/* Play/Pause Overlay Button */}
              <button
                onClick={() => isPlaying ? handlePause() : handlePlay()}
                className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 hover:bg-opacity-40 transition-colors"
              >
                <div className="w-20 h-20 bg-black bg-opacity-70 rounded-full flex items-center justify-center">
                  {isPlaying ? (
                    <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
                    </svg>
                  ) : (
                    <svg className="w-10 h-10 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  )}
                </div>
              </button>
              
              {/* Custom Volume Control */}
              <div className="absolute bottom-16 left-4 right-4 bg-black bg-opacity-70 rounded-lg p-3">
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                  </svg>
                  <input
                    type="range"
                    min="0"
                    max="1.5"
                    step="0.1"
                    value={volume}
                    onChange={handleVolumeChange}
                    className="flex-1 h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer"
                  />
                  <span className="text-white text-sm font-semibold">{Math.round(volume * 100)}%</span>
                </div>
              </div>
              
              {/* Fullscreen Button */}
              <button
                onClick={handleFullscreen}
                className="absolute top-4 right-4 bg-black bg-opacity-70 rounded-full p-2 hover:bg-opacity-90 transition-colors"
              >
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  {isFullscreen ? (
                    <path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z"/>
                  ) : (
                    <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/>
                  )}
                </svg>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}