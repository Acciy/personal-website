'use client';
import { useEffect, useRef, useCallback } from 'react';

interface Star {
  x: number;
  y: number;
  size: number;
  opacity: number;
  twinkleSpeed: number;
  twinklePhase: number;
  hue: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  trail: { x: number; y: number }[];
}

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const shootingStarsRef = useRef<ShootingStar[]>([]);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const timeRef = useRef(0);
  const animFrameRef = useRef<number>(0);

  const initStars = useCallback((width: number, height: number) => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return [];

    const isMobile = width < 768;
    const count = isMobile ? 60 : 120;
    const stars: Star[] = [];

    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.8 + 0.3,
        opacity: Math.random() * 0.6 + 0.2,
        twinkleSpeed: Math.random() * 0.03 + 0.005,
        twinklePhase: Math.random() * Math.PI * 2,
        hue: [200, 260, 300, 38][Math.floor(Math.random() * 4)] + Math.random() * 20,
      });
    }
    return stars;
  }, []);

  const spawnShootingStar = useCallback((width: number, _height: number) => {
    const angle = Math.random() * 0.5 + 0.3; // 0.3-0.8 radians (diagonal down-right)
    const speed = Math.random() * 4 + 3;
    return {
      x: Math.random() * width * 0.7,
      y: Math.random() * 200,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 0,
      maxLife: Math.random() * 60 + 40,
      trail: [] as { x: number; y: number }[],
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      if (starsRef.current.length === 0) {
        starsRef.current = initStars(canvas.width, canvas.height);
      }
    };

    const handleMouse = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouse, { passive: true });

    // Spawn shooting stars periodically
    const shootingStarInterval = setInterval(() => {
      if (Math.random() < 0.3) {
        shootingStarsRef.current.push(spawnShootingStar(canvas.width, canvas.height));
      }
    }, 3000);

    const animate = () => {
      timeRef.current += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const stars = starsRef.current;
      const mouse = mouseRef.current;
      const t = timeRef.current;

      // Draw stars with twinkling
      for (const s of stars) {
        const twinkle = Math.sin(t * s.twinkleSpeed + s.twinklePhase) * 0.5 + 0.5;
        const currentOpacity = s.opacity * (0.4 + twinkle * 0.6);

        // Mouse proximity glow
        const dx = s.x - mouse.x;
        const dy = s.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const mouseGlow = dist < 120 ? (120 - dist) / 120 * 0.4 : 0;

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);

        // Star glow
        const r = 0.3 + mouseGlow;
        ctx.fillStyle = `hsla(${s.hue}, 60%, 70%, ${currentOpacity + mouseGlow})`;
        ctx.fill();

        // Larger glow for nearby stars
        if (mouseGlow > 0.05) {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${s.hue}, 60%, 60%, ${mouseGlow * 0.3})`;
          ctx.fill();
        }

        // Connections between nearby stars
        for (const other of stars) {
          if (other === s) continue;
          const ddx = s.x - other.x;
          const ddy = s.y - other.y;
          const d = Math.sqrt(ddx * ddx + ddy * ddy);
          if (d < 100 && d > 5) {
            const lineOpacity = 0.04 * (1 - d / 100) * (twinkle + 0.5);
            ctx.beginPath();
            ctx.strokeStyle = `hsla(220, 60%, 60%, ${lineOpacity})`;
            ctx.lineWidth = 0.3;
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        }
      }

      // Draw shooting stars
      const shootingStars = shootingStarsRef.current;
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const ss = shootingStars[i];
        ss.x += ss.vx;
        ss.y += ss.vy;
        ss.life++;
        ss.trail.push({ x: ss.x, y: ss.y });

        // Keep trail length limited
        if (ss.trail.length > 20) ss.trail.shift();

        // Draw trail
        if (ss.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(ss.trail[0].x, ss.trail[0].y);
          for (let j = 1; j < ss.trail.length; j++) {
            ctx.lineTo(ss.trail[j].x, ss.trail[j].y);
          }
          const progress = ss.life / ss.maxLife;
          const trailOpacity = progress < 0.3 ? progress / 0.3 : 1 - (progress - 0.3) / 0.7;
          ctx.strokeStyle = `hsla(200, 80%, 80%, ${trailOpacity * 0.6})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // Head glow
          ctx.beginPath();
          ctx.arc(ss.x, ss.y, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(200, 80%, 90%, ${trailOpacity})`;
          ctx.fill();
        }

        // Remove dead shooting stars
        if (ss.life > ss.maxLife || ss.x > canvas.width + 50 || ss.y > canvas.height + 50) {
          shootingStars.splice(i, 1);
        }
      }

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      clearInterval(shootingStarInterval);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouse);
    };
  }, [initStars, spawnShootingStar]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ opacity: 0.7 }}
    />
  );
}
