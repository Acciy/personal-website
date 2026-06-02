'use client';
import { useState, useEffect } from 'react';

export type PerformanceTier = 'high' | 'mid' | 'low';

export interface PerformanceInfo {
  tier: PerformanceTier;
  isMobile: boolean;
  isReducedMotion: boolean;
  coreCount: number;
}

function detectTier(): PerformanceInfo {
  const cores = navigator.hardwareConcurrency ?? 4;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = window.innerWidth < 768;

  let tier: PerformanceTier = 'mid';

  if (reducedMotion) {
    tier = 'low';
  } else if (cores >= 8 && !isMobile) {
    tier = 'high';
  } else if (cores >= 4) {
    tier = 'mid';
  } else {
    tier = 'low';
  }

  return { tier, isMobile, isReducedMotion: reducedMotion, coreCount: cores };
}

export default function usePerformanceTier(): PerformanceInfo {
  const [info, setInfo] = useState<PerformanceInfo>({
    tier: 'mid',
    isMobile: false,
    isReducedMotion: false,
    coreCount: 4,
  });

  useEffect(() => {
    setInfo(detectTier());

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMediaChange = () => setInfo(detectTier());
    mediaQuery.addEventListener('change', onMediaChange);

    const onResize = () => setInfo(detectTier());
    window.addEventListener('resize', onResize);

    return () => {
      mediaQuery.removeEventListener('change', onMediaChange);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return info;
}
