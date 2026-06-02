'use client';
import { createContext, useContext, useMemo, type ReactNode } from 'react';
import usePerformanceTier, { type PerformanceInfo } from '@/hooks/usePerformanceTier';

const PerformanceContext = createContext<PerformanceInfo>({
  tier: 'mid',
  isMobile: false,
  isReducedMotion: false,
  coreCount: 4,
});

export function PerformanceProvider({ children }: { children: ReactNode }) {
  const info = usePerformanceTier();
  const value = useMemo(() => info, [info.tier, info.isMobile, info.isReducedMotion, info.coreCount]);
  return <PerformanceContext.Provider value={value}>{children}</PerformanceContext.Provider>;
}

export function usePerformance(): PerformanceInfo {
  return useContext(PerformanceContext);
}
