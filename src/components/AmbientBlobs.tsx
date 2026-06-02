'use client';
import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { usePerformance } from '@/context/PerformanceContext';

export default function AmbientBlobs() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { tier } = usePerformance();

  const blobCount = tier === 'high' ? 4 : tier === 'mid' ? 2 : 1;
  if (tier === 'low') return null;

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Blob 1: Cyan top-left */}
      <motion.div
        animate={{
          x: ['-10%', '5%', '-5%', '-10%'],
          y: ['-5%', '10%', '0%', '-5%'],
          scale: [1, 1.15, 0.95, 1],
          opacity: [0.08, 0.15, 0.06, 0.08],
        }}
        transition={{ repeat: Infinity, duration: 24, ease: 'easeInOut' }}
        className="absolute -top-[10%] -left-[5%] w-[600px] h-[600px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(0,212,255,0.12) 0%, rgba(0,212,255,0.04) 40%, transparent 70%)',
          filter: 'blur(100px)',
        }}
      />

      {/* Blob 2: Purple bottom-right */}
      <motion.div
        animate={{
          x: ['5%', '-8%', '3%', '5%'],
          y: ['10%', '-5%', '5%', '10%'],
          scale: [1, 1.1, 0.9, 1],
          opacity: [0.06, 0.12, 0.05, 0.06],
        }}
        transition={{ repeat: Infinity, duration: 28, ease: 'easeInOut' }}
        className="absolute -bottom-[10%] -right-[5%] w-[600px] h-[600px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(168,85,247,0.1) 0%, rgba(168,85,247,0.03) 40%, transparent 70%)',
          filter: 'blur(100px)',
        }}
      />

      {blobCount >= 3 && (
        <>
          {/* Blob 3: Pink top-right */}
          <motion.div
            animate={{
              x: ['-5%', '10%', '0%', '-5%'],
              y: ['0%', '-8%', '5%', '0%'],
              scale: [0.9, 1.2, 1, 0.9],
              opacity: [0.04, 0.1, 0.03, 0.04],
            }}
            transition={{ repeat: Infinity, duration: 30, ease: 'easeInOut', delay: 5 }}
            className="absolute -top-[5%] -right-[10%] w-[500px] h-[500px] rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(236,72,153,0.08) 0%, rgba(236,72,153,0.02) 40%, transparent 70%)',
              filter: 'blur(90px)',
            }}
          />

          {/* Blob 4: Gold center */}
          <motion.div
            animate={{
              x: ['0%', '3%', '-3%', '0%'],
              y: ['-3%', '5%', '-2%', '-3%'],
              scale: [1, 0.85, 1.1, 1],
              opacity: [0.03, 0.08, 0.02, 0.03],
            }}
            transition={{ repeat: Infinity, duration: 22, ease: 'easeInOut', delay: 8 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(212,168,83,0.06) 0%, rgba(212,168,83,0.02) 40%, transparent 70%)',
              filter: 'blur(120px)',
            }}
          />
        </>
      )}
    </div>
  );
}
