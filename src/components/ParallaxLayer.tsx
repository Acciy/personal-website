'use client';
import { motion, useScroll, useTransform, type MotionStyle, type UseScrollOptions } from 'framer-motion';
import { useRef, type ReactNode } from 'react';

interface ParallaxLayerProps {
  children: ReactNode;
  speed: number;
  className?: string;
  offset?: UseScrollOptions['offset'];
  style?: MotionStyle;
}

export default function ParallaxLayer({
  children,
  speed,
  className = '',
  offset,
  style,
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: offset ?? ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', `${speed * 30}%`]);
  const opacityForward = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const opacityReverse = useTransform(scrollYProgress, [0, 0.3, 0.8], [0, 1, 0]);
  const opacity = speed < 0 ? opacityReverse : opacityForward;

  return (
    <motion.div ref={ref} style={{ y, opacity, ...style }} className={className}>
      {children}
    </motion.div>
  );
}
