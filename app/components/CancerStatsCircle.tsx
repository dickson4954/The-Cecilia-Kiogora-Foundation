'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface CancerStatsCircleProps {
  annualCases: number;
  annualDeaths: number;
  cancerTypes: Array<{
    name: string;
    cases: number;
    percentage: string;
  }>;
}

export default function CancerStatsCircle({
  annualCases,
  annualDeaths,
  cancerTypes
}: CancerStatsCircleProps) {
  const [progress, setProgress] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const timelineLineRef = useRef<HTMLDivElement>(null);
  
  const survivalRate = ((annualCases - annualDeaths) / annualCases) * 100;
  const deathRate = (annualDeaths / annualCases) * 100;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const animateProgress = () => {
      setProgress(prev => {
        if (prev < 100) {
          return prev + 2;
        }
        return prev;
      });
    };

    const interval = setInterval(animateProgress, 30);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Handle high DPI displays for crisp rendering
    const dpr = window.devicePixelRatio || 1;
    const size = 300;

    const setupCanvas = () => {
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      canvas.style.width = `${size}px`;
      canvas.style.height = `${size}px`;
      ctx.scale(dpr, dpr);
    };

    setupCanvas();

    // Enable image smoothing for crisp rendering
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const centerX = size / 2;
    const centerY = size / 2;
    const radius = Math.min(centerX, centerY) - 20;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw background circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 20;
    ctx.stroke();

    // Calculate angles
    const greenAngle = (survivalRate / 100) * 2 * Math.PI;
    const redAngle = (deathRate / 100) * 2 * Math.PI;

    // Draw green arc (survival rate)
    const animatedGreenAngle = (greenAngle * progress) / 100;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, -Math.PI / 2, -Math.PI / 2 + animatedGreenAngle);
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 20;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Draw red arc (death rate)
    const animatedRedAngle = (redAngle * progress) / 100;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, -Math.PI / 2 + greenAngle, -Math.PI / 2 + greenAngle + animatedRedAngle);
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 20;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Draw center text
    ctx.fillStyle = '#000000';
    ctx.font = 'bold 28px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${annualCases.toLocaleString()}`, centerX, centerY);

    ctx.fillStyle = '#6b7280';
    ctx.font = '14px Arial';
    ctx.fillText('Annual Cases', centerX, centerY + 25);

  }, [progress, survivalRate, deathRate, annualCases]);

  // Animate timeline line on scroll
  useEffect(() => {
    if (!timelineLineRef.current || !timelineRef.current) return;

    const line = timelineLineRef.current;
    const container = timelineRef.current;

    // Set initial state
    gsap.set(line, { height: '0%' });

    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const containerRect = container.getBoundingClientRect();
          const windowHeight = window.innerHeight;

          // Calculate how much of the container has been scrolled through
          const containerTop = containerRect.top;
          const containerHeight = containerRect.height;

          // Calculate progress (0 to 1) based on scroll position
          let progress = 1 - (containerTop / windowHeight);
          progress = Math.max(0, Math.min(1, progress));

          // Animate line height based on scroll progress
          gsap.set(line, { height: `${progress * 100}%` });

          ticking = false;
        });

        ticking = true;
      }
    };

    // Add scroll event listener
    window.addEventListener('scroll', handleScroll);
    // Initial call
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      gsap.killTweensOf(line);
    };
  }, []);

  return (
    <div className="grid md:grid-cols-2 gap-8 items-center">
      {/* Left side - Circular Progress */}
      <div className="flex flex-col items-center">
        {/* Legend Labels */}
        <div className="flex items-center justify-center gap-8 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded-full"></div>
            <span className="text-sm text-black">Survival Rate: {survivalRate.toFixed(1)}%</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded-full"></div>
            <span className="text-sm text-black">Death Rate: {deathRate.toFixed(1)}%</span>
          </div>
        </div>

        <div className="relative">
          <canvas
            ref={canvasRef}
            style={{ width: '300px', height: '300px' }}
            className="max-w-full h-auto"
          />
        </div>
        <div className="mt-6 text-center">
          <p className="text-black text-sm">
            Based on GLOBOCAN 2024 data for Kenya
          </p>
        </div>
      </div>

      {/* Right side - Leading Cancer Types Card */}
      <div className="rounded-lg p-6" style={{ backgroundColor: '#6C8293' }}>
        <h3 className="text-xl font-bold text-black mb-6">Leading Cancer Types in Kenya</h3>
        <div ref={timelineRef} className="relative">
          {/* Timeline Line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-300">
            <div ref={timelineLineRef} className="w-full bg-[#C85A32]"></div>
          </div>

          {/* Cancer Types List */}
          <div className="space-y-6">
            {cancerTypes.map((cancer, index) => (
              <div key={index} className="flex items-start gap-4 relative">
                {/* Timeline Dot */}
                <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center text-white font-bold text-sm flex-shrink-0 z-10">
                  {index + 1}
                </div>
                {/* Content */}
                <div className="flex-1 pt-2">
                  <h4 className="font-bold text-black text-lg">{cancer.name}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-white">{cancer.cases.toLocaleString()} cases</span>
                    <span className="text-white text-sm">({cancer.percentage})</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-6 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded">
          <p className="text-black text-sm">
            <strong>Important:</strong> Cancer is the second leading cause of death in Kenya and the leading cause among females.
          </p>
        </div>
      </div>
    </div>
  );
}