'use client';
import { useEffect, useRef, useCallback } from 'react';

interface StreamDrop {
  x: number;
  y: number;
  speed: number;
  chars: string[];
  length: number;
  opacity: number;
  hue: number; // 190=cayan, 270=purple
  fontSize: number;
  headIndex: number; // current char position in the drop
}

const CHARS = '01アイウエオカキクケコサシスセソタチツテトナニヌネノABCDEF0123456789$%#@&*';

function randomChar(): string {
  return CHARS[Math.floor(Math.random() * CHARS.length)];
}

export default function DataStreamBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dropsRef = useRef<StreamDrop[]>([]);
  const animFrameRef = useRef<number>(0);
  const timeRef = useRef(0);

  const initDrops = useCallback((width: number, height: number) => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return [];

    const isMobile = width < 768;
    const colWidth = isMobile ? 32 : 24;
    const cols = Math.floor(width / colWidth);
    const drops: StreamDrop[] = [];

    for (let i = 0; i < cols; i++) {
      // Higher density: 65% of columns have drops
      if (Math.random() > 0.65) continue;

      const length = Math.floor(Math.random() * 10) + 5;
      const chars: string[] = [];
      for (let j = 0; j < length; j++) {
        chars.push(randomChar());
      }

      drops.push({
        x: i * colWidth + Math.random() * 10,
        y: Math.random() * height * -1,
        speed: Math.random() * 0.4 + 0.15,
        chars,
        length,
        opacity: Math.random() * 0.12 + 0.06,
        hue: Math.random() > 0.5 ? 190 : 275,
        fontSize: Math.random() * 5 + 11,
        headIndex: 0,
      });
    }
    return drops;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      dropsRef.current = initDrops(canvas.width, canvas.height);
    };

    resize();
    window.addEventListener('resize', resize);

    const animate = () => {
      timeRef.current += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = timeRef.current;
      const drops = dropsRef.current;

      for (const drop of drops) {
        // Move drop down
        drop.y += drop.speed;

        // Reset if off screen
        if (drop.y > canvas.height + drop.length * drop.fontSize) {
          drop.y = Math.random() * -100;
          drop.speed = Math.random() * 0.4 + 0.15;
          drop.opacity = Math.random() * 0.12 + 0.06;
          drop.hue = Math.random() > 0.5 ? 190 : 275;
          drop.length = Math.floor(Math.random() * 8) + 3;
          drop.chars = [];
          for (let j = 0; j < drop.length; j++) {
            drop.chars.push(randomChar());
          }
        }

        // Change some chars randomly
        if (Math.random() < 0.03) {
          const idx = Math.floor(Math.random() * drop.chars.length);
          drop.chars[idx] = randomChar();
        }

        // Draw each character in the column
        for (let i = 0; i < drop.chars.length; i++) {
          const charY = drop.y - i * (drop.fontSize + 2);

          // Skip if off screen
          if (charY < -drop.fontSize || charY > canvas.height + drop.fontSize) continue;

          // Fade: head character brightest, trail fades
          const fadeRatio = 1 - i / drop.chars.length;
          const charOpacity = drop.opacity * fadeRatio * 3;

          // Head character brighter
          const isHead = i === 0;
          const finalOpacity = Math.min(isHead ? charOpacity * 1.8 : charOpacity, 0.7);

          // Saturation: use the cyan/purple hue
          const lightness = isHead ? 90 : 75;
          const saturation = isHead ? 90 : 70;

          ctx.font = `${drop.fontSize}px "JetBrains Mono", "Fira Code", monospace`;
          ctx.fillStyle = `hsla(${drop.hue}, ${saturation}%, ${lightness}%, ${finalOpacity})`;

          // Subtle glow for head character
          if (isHead) {
            ctx.shadowColor = `hsla(${drop.hue}, 80%, 70%, ${finalOpacity * 0.4})`;
            ctx.shadowBlur = 5;
          } else {
            ctx.shadowColor = 'transparent';
            ctx.shadowBlur = 0;
          }

          ctx.fillText(drop.chars[i], drop.x, charY);
        }
      }

      // Reset shadow
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [initDrops]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[1] pointer-events-none"
      style={{ opacity: 0.85 }}
      aria-hidden="true"
    />
  );
}
