import React from 'react';

interface OceanWavesProps {
  variant?: 'light' | 'dark';
  position?: 'bottom' | 'top';
  className?: string;
}

const WAVE_LAYERS = {
  light: [
    {
      fill: 'rgba(20, 184, 166, 0.08)',
      animClass: 'animate-wave-slow',
      heightClass: 'h-16 sm:h-24',
      d: 'M0,64 C200,110 400,18 600,64 C800,110 1000,18 1200,64 C1400,110 1600,18 1800,64 C2000,110 2200,18 2400,64 L2400,120 L0,120 Z',
    },
    {
      fill: 'rgba(6, 182, 212, 0.07)',
      animClass: 'animate-wave-medium',
      heightClass: 'h-14 sm:h-20',
      d: 'M0,72 C180,28 420,108 600,72 C780,28 1020,108 1200,72 C1380,28 1620,108 1800,72 C1980,28 2220,108 2400,72 L2400,120 L0,120 Z',
    },
    {
      fill: 'rgba(13, 148, 136, 0.05)',
      animClass: 'animate-wave-fast',
      heightClass: 'h-10 sm:h-16',
      d: 'M0,80 C220,42 380,112 600,80 C820,42 980,112 1200,80 C1420,42 1580,112 1800,80 C2020,42 2180,112 2400,80 L2400,120 L0,120 Z',
    },
  ],
  dark: [
    {
      fill: 'rgba(45, 212, 191, 0.11)',
      animClass: 'animate-wave-slow',
      heightClass: 'h-16 sm:h-24',
      d: 'M0,64 C200,110 400,18 600,64 C800,110 1000,18 1200,64 C1400,110 1600,18 1800,64 C2000,110 2200,18 2400,64 L2400,120 L0,120 Z',
    },
    {
      fill: 'rgba(34, 211, 238, 0.08)',
      animClass: 'animate-wave-medium',
      heightClass: 'h-14 sm:h-20',
      d: 'M0,72 C180,28 420,108 600,72 C780,28 1020,108 1200,72 C1380,28 1620,108 1800,72 C1980,28 2220,108 2400,72 L2400,120 L0,120 Z',
    },
    {
      fill: 'rgba(90, 47, 216, 0.14)',
      animClass: 'animate-wave-fast',
      heightClass: 'h-10 sm:h-16',
      d: 'M0,80 C220,42 380,112 600,80 C820,42 980,112 1200,80 C1420,42 1580,112 1800,80 C2020,42 2180,112 2400,80 L2400,120 L0,120 Z',
    },
  ],
};

/**
 * Layered, gently animated SVG ocean waves for landing page sections.
 */
export default function OceanWaves({
  variant = 'light',
  position = 'bottom',
  className = '',
}: OceanWavesProps) {
  const layers = WAVE_LAYERS[variant];
  const positionClass =
    position === 'top' ? 'top-0 rotate-180' : 'bottom-0';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute left-0 right-0 ${positionClass} overflow-hidden z-[2] ${className}`}
    >
      <div className="relative w-full h-16 sm:h-24">
        {layers.map((layer, index) => (
          <div
            key={index}
            className={`absolute bottom-0 left-0 w-[200%] ${layer.heightClass} ${layer.animClass}`}
          >
            <svg
              viewBox="0 0 2400 120"
              preserveAspectRatio="none"
              className="w-full h-full block"
            >
              <path d={layer.d} fill={layer.fill} />
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
}

