'use client';
import { useRef, useState, useCallback, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { usePerformance } from '@/context/PerformanceContext';

interface MagneticButtonProps {
  href: string;
  children: ReactNode;
  className?: string;
  isPrimary?: boolean;
}

export default function MagneticButton({ href, children, className = '', isPrimary = false }: MagneticButtonProps) {
  const btnRef = useRef<HTMLAnchorElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const { tier } = usePerformance();
  const magneticEnabled = tier === 'high';

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (!magneticEnabled || !btnRef.current) return;
      const rect = btnRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        setPos({ x: dx * 0.08, y: dy * 0.08 });
      }
    },
    [magneticEnabled]
  );

  const handleMouseLeave = useCallback(() => {
    setPos({ x: 0, y: 0 });
  }, []);

  const baseClass = isPrimary
    ? 'glass-cta group relative px-10 py-4 font-semibold rounded-full overflow-hidden transition-all duration-300 text-base'
    : 'group relative px-10 py-4 border border-white/10 text-text-primary font-semibold rounded-full hover:border-accent/50 hover:text-accent transition-all duration-300 text-base';

  return (
    <motion.a
      ref={btnRef}
      href={href}
      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={magneticEnabled ? { x: pos.x, y: pos.y } : {}}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      whileHover={!magneticEnabled ? { scale: 1.05 } : undefined}
      whileTap={{ scale: 0.95 }}
      className={`${baseClass} ${className}`}
    >
      {isPrimary ? (
        <>
          <span className="relative z-10">{children}</span>
          <div className="absolute inset-0 bg-gradient-to-r from-accent via-accent-purple to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
            style={{
              background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.15) 50%, transparent 100%)',
              transform: 'translateX(-100%)',
              animation: 'scanlineSweep 2s ease-in-out infinite',
            }}
          />
        </>
      ) : (
        <>{children}</>
      )}
    </motion.a>
  );
}
