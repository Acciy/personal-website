'use client';
import { type ReactNode } from 'react';
import { usePerformance } from '@/context/PerformanceContext';

interface TextShineProps {
  children: ReactNode;
  className?: string;
}

export default function TextShine({ children, className = '' }: TextShineProps) {
  const { tier } = usePerformance();
  if (tier === 'low') return <span className={className}>{children}</span>;

  return (
    <span className={`relative inline-block ${className}`}>
      {children}
      <span
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.08) 47%, rgba(255,255,255,0.03) 50%, transparent 65%)',
          backgroundSize: '200% 100%',
          animation: 'textShine 6s ease-in-out infinite',
          mixBlendMode: 'overlay',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
        aria-hidden="true"
      />
    </span>
  );
}
