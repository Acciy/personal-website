'use client';
import { useRef, useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { usePerformance } from '@/context/PerformanceContext';

interface Avatar3DProps {
  avatarSrc: string;
  alt: string;
  size?: 'sm' | 'md';
}

export default function Avatar3D({ avatarSrc, alt, size = 'md' }: Avatar3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const { tier } = usePerformance();
  const enabled = tier === 'high';

  const dims = size === 'sm' ? 'w-36 h-36' : 'w-36 h-36 sm:w-44 sm:h-44';

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!enabled) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      setRotate({ x: dy * -8, y: dx * 8 });

      // Halo lag
      if (haloRef.current) {
        haloRef.current.style.transform = `translate(${-dx * 6}px, ${-dy * 6}px)`;
        haloRef.current.style.transition = 'transform 0.15s ease-out';
      }
    },
    [enabled]
  );

  const handleMouseLeave = useCallback(() => {
    setRotate({ x: 0, y: 0 });
    if (haloRef.current) {
      haloRef.current.style.transform = 'translate(0px, 0px)';
      haloRef.current.style.transition = 'transform 0.5s ease-out';
    }
  }, []);

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.8, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      style={{
        perspective: '600px',
        transformStyle: 'preserve-3d',
      }}
      className="relative"
    >
      {/* Outer rotating gradient ring */}
      <motion.div
        ref={haloRef}
        animate={{ rotate: enabled ? 360 : 0 }}
        transition={{ repeat: Infinity, duration: 60, ease: 'linear' }}
        className="absolute -inset-5 rounded-full bg-gradient-to-r from-accent via-accent-purple to-accent-pink opacity-30 blur-sm"
        style={{ borderRadius: '9999px' }}
      />

      {/* Middle glow ring */}
      <div className="absolute -inset-3 rounded-full border-2 border-accent/15 shadow-[0_0_40px_rgba(0,212,255,0.15)]" />

      {/* Avatar container with tilt */}
      <motion.div
        animate={{ rotateX: rotate.x, rotateY: rotate.y }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        style={{ transformStyle: 'preserve-3d' }}
        className={`relative ${dims} rounded-full overflow-hidden border-2 border-white/10`}
      >
        <Image
          src={avatarSrc}
          alt={alt}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 144px, 176px"
          priority
        />

        {/* Scanline overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.06]"
          style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,212,255,0.15) 2px, rgba(0,212,255,0.15) 3px)',
            animation: enabled ? 'scanlineMove 4s linear infinite' : 'none',
          }}
        />
      </motion.div>

      {/* Online dot */}
      <motion.div
        animate={{ opacity: [1, 0.4, 1] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-400 rounded-full border-2 border-background shadow-[0_0_10px_rgba(34,197,94,0.5)]"
      />
    </motion.div>
  );
}
