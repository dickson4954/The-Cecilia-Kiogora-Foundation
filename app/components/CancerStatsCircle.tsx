'use client';

import { useEffect, useRef, useState } from 'react';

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

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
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
    ctx.fillStyle = '#1f2937';
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${annualCases.toLocaleString()}`, centerX, centerY - 10);
    
    ctx.fillStyle = '#6b7280';
    ctx.font = '14px Arial';
    ctx.fillText('Annual Cases', centerX, centerY + 15);

  }, [progress, survivalRate, deathRate, annualCases]);

  return (
    <div className="grid md:grid-cols-2 gap-8 items-center">
      {/* Left side - Circular Progress */}
      <div className="flex flex-col items-center">
        <div className="relative">
          <canvas
            ref={canvasRef}
            width={300}
            height={300}
            className="max-w-full h-auto"
          />
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded-full"></div>
            <span className="text-sm text-gray-700">Survival Rate: {survivalRate.toFixed(1)}%</span>
          </div>
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded-full"></div>
            <span className="text-sm text-gray-700">Death Rate: {deathRate.toFixed(1)}%</span>
          </div>
        </div>
        <div className="mt-6 text-center">
          <p className="text-gray-600 text-sm">
            Based on GLOBOCAN 2024 data for Kenya
          </p>
        </div>
      </div>

      {/* Right side - Leading Cancer Types Card */}
      <div className="bg-white rounded-lg p-6">
        <h3 className="text-xl font-bold text-black mb-4">Leading Cancer Types in Kenya</h3>
        <div className="space-y-4">
          {cancerTypes.map((cancer, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center text-green-800 font-bold text-sm">
                  {index + 1}
                </div>
                <span className="font-semibold text-gray-800">{cancer.name}</span>
              </div>
              <div className="text-right">
                <span className="text-gray-600 text-sm">{cancer.cases.toLocaleString()} cases</span>
                <span className="text-gray-500 text-xs ml-2">({cancer.percentage})</span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded">
          <p className="text-gray-700 text-sm">
            <strong>Important:</strong> Cancer is the second leading cause of death in Kenya and the leading cause among females.
          </p>
        </div>
      </div>
    </div>
  );
}