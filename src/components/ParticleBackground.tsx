'use client';
import { useEffect, useRef, useCallback } from 'react';
import { usePerformance } from '@/context/PerformanceContext';
import { CONSTELLATIONS, projectConstellation, type ConstellationDef } from './particles/constellations';

interface Star {
  x: number; y: number;
  vx: number; vy: number;
  size: number; opacity: number;
  twinkleSpeed: number; twinklePhase: number;
  hue: number;
}

interface ShootingStar {
  x: number; y: number;
  vx: number; vy: number;
  life: number; maxLife: number;
  trail: { x: number; y: number }[];
  hue: number;
}

interface ConstellationInstance {
  def: ConstellationDef;
  points: { x: number; y: number }[];
  baseX: number; baseY: number;
  rotation: number;
  rotationSpeed: number;
}

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const constellationsRef = useRef<ConstellationInstance[]>([]);
  const shootingStarsRef = useRef<ShootingStar[]>([]);
  const mouseRef = useRef({ x: -1000, y: -1000, tx: -1000, ty: -1000 });
  const timeRef = useRef(0);
  const animFrameRef = useRef<number>(0);
  const { tier, isMobile } = usePerformance();

  const getParticleCount = useCallback(() => {
    if (tier === 'high') return isMobile ? 40 : 60;
    if (tier === 'mid') return isMobile ? 25 : 40;
    return isMobile ? 12 : 20;
  }, [tier, isMobile]);

  const getConstellationCount = useCallback(() => {
    if (tier === 'high') return 3;
    if (tier === 'mid') return 2;
    return 0;
  }, [tier]);

  const initStars = useCallback((width: number, height: number) => {
    if (tier === 'low') return [];
    const count = getParticleCount();
    const stars: Star[] = [];
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        size: Math.random() * 1.8 + 0.3,
        opacity: Math.random() * 0.5 + 0.15,
        twinkleSpeed: Math.random() * 0.03 + 0.005,
        twinklePhase: Math.random() * Math.PI * 2,
        hue: [200, 260, 300, 38][Math.floor(Math.random() * 4)] + Math.random() * 20,
      });
    }
    return stars;
  }, [getParticleCount, tier]);

  const initConstellations = useCallback((width: number, height: number) => {
    const count = getConstellationCount();
    const instances: ConstellationInstance[] = [];
    const used = new Set<number>();

    for (let i = 0; i < count; i++) {
      let idx: number;
      do { idx = Math.floor(Math.random() * CONSTELLATIONS.length); } while (used.has(idx));
      used.add(idx);

      const def = CONSTELLATIONS[idx];
      const offsetX = (Math.random() - 0.5) * width * 0.3;
      const offsetY = (Math.random() - 0.5) * height * 0.2;
      instances.push({
        def,
        points: projectConstellation(def, width, height, offsetX, offsetY),
        baseX: offsetX,
        baseY: offsetY,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.0003,
      });
    }
    return instances;
  }, [getConstellationCount]);

  const spawnShootingStar = useCallback((width: number, height: number) => {
    const angle = Math.random() * 0.5 + 0.3;
    const speed = Math.random() * 5 + 3;
    return {
      x: Math.random() * width * 0.7,
      y: Math.random() * height * 0.3,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 0,
      maxLife: Math.random() * 50 + 35,
      trail: [] as { x: number; y: number }[],
      hue: [200, 260, 40, 30][Math.floor(Math.random() * 4)],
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
      starsRef.current = initStars(canvas.width, canvas.height);
      constellationsRef.current = initConstellations(canvas.width, canvas.height);
    };

    const handleMouse = (e: MouseEvent) => {
      mouseRef.current.tx = e.clientX;
      mouseRef.current.ty = e.clientY;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouse, { passive: true });

    // Shooting stars periodically
    const meteorInterval = setInterval(() => {
      if (Math.random() < 0.25) {
        shootingStarsRef.current.push(spawnShootingStar(canvas.width, canvas.height));
      }
    }, 4000);

    // Meteor shower events (every 30-90s)
    let meteorShowerActive = false;
    let meteorShowerTimer = 0;
    let nextShowerIn = 30 + Math.random() * 60;
    const showerInterval = setInterval(() => {
      nextShowerIn--;
      if (nextShowerIn <= 0 && !meteorShowerActive) {
        meteorShowerActive = true;
        meteorShowerTimer = 100; // ~5 sec shower
        nextShowerIn = 30 + Math.random() * 60;
      }
    }, 1000);

    const animate = () => {
      timeRef.current += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = timeRef.current;
      const mouse = mouseRef.current;

      // Smooth mouse following
      mouse.x += (mouse.tx - mouse.x) * 0.08;
      mouse.y += (mouse.ty - mouse.y) * 0.08;

      // Meteor shower
      if (meteorShowerActive) {
        meteorShowerTimer--;
        if (meteorShowerTimer % 15 === 0 && shootingStarsRef.current.length < 5) {
          shootingStarsRef.current.push(spawnShootingStar(canvas.width, canvas.height));
        }
        if (meteorShowerTimer <= 0) meteorShowerActive = false;
      }

      // Draw constellation connections
      const inViewConsts = constellationsRef.current;
      if (inViewConsts.length > 0) {
        for (const c of inViewConsts) {
          c.rotation += c.rotationSpeed;
          const cos = Math.cos(c.rotation);
          const sin = Math.sin(c.rotation);

          ctx.beginPath();
          ctx.strokeStyle = c.def.color;
          ctx.lineWidth = 0.4;

          const pts = c.points;
          for (let i = 0; i < pts.length - 1; i++) {
            const ax = pts[i].x; const ay = pts[i].y;
            const bx = pts[i + 1].x; const by = pts[i + 1].y;
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
          }
          ctx.stroke();

          // Draw constellation star points
          for (const p of pts) {
            const pulse = Math.sin(t * 0.008 + p.x * 0.01) * 0.5 + 0.5;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 1.2 + pulse * 0.6, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(200, 60%, 80%, ${0.2 + pulse * 0.15})`;
            ctx.fill();
          }
        }
      }

      // Draw free stars
      const stars = starsRef.current;
      for (const s of stars) {
        // Mouse attraction (within 200px)
        const dx = s.x - mouse.x;
        const dy = s.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 200 && dist > 10) {
          const force = (200 - dist) / 200 * 0.02;
          s.vx -= (dx / dist) * force;
          s.vy -= (dy / dist) * force;
        }

        // Move
        s.x += s.vx;
        s.y += s.vy;

        // Damping
        s.vx *= 0.995;
        s.vy *= 0.995;

        // Wrap
        if (s.x < -20) s.x = canvas.width + 20;
        if (s.x > canvas.width + 20) s.x = -20;
        if (s.y < -20) s.y = canvas.height + 20;
        if (s.y > canvas.height + 20) s.y = -20;

        const twinkle = Math.sin(t * s.twinkleSpeed + s.twinklePhase) * 0.5 + 0.5;
        const currentOpacity = s.opacity * (0.3 + twinkle * 0.7);

        // Mouse proximity glow
        const mouseGlow = dist < 120 ? (120 - dist) / 120 * 0.5 : 0;

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${s.hue}, 60%, 75%, ${currentOpacity + mouseGlow})`;
        ctx.fill();

        if (mouseGlow > 0.05) {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size * 3, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${s.hue}, 60%, 65%, ${mouseGlow * 0.25})`;
          ctx.fill();
        }

        // Connections between nearby stars (high/mid tier, every 3 frames)
        const shouldDrawConnections = t % 3 === 0;
        if (tier !== 'low' && shouldDrawConnections) {
          const startIdx = stars.indexOf(s);
          for (let j = startIdx + 1; j < stars.length; j++) {
            const other = stars[j];
            const ddx = s.x - other.x;
            const ddy = s.y - other.y;
            const d = Math.sqrt(ddx * ddx + ddy * ddy);
            if (d < 150 && d > 5) {
              const lineOpacity = 0.06 * (1 - d / 150) * (twinkle + 0.4);
              ctx.beginPath();
              ctx.strokeStyle = `hsla(220, 60%, 60%, ${lineOpacity})`;
              ctx.lineWidth = 0.3;
              ctx.moveTo(s.x, s.y);
              ctx.lineTo(other.x, other.y);
              ctx.stroke();
            }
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
        if (ss.trail.length > 25) ss.trail.shift();

        if (ss.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(ss.trail[0].x, ss.trail[0].y);
          for (let j = 1; j < ss.trail.length; j++) {
            ctx.lineTo(ss.trail[j].x, ss.trail[j].y);
          }
          const progress = ss.life / ss.maxLife;
          const trailOpacity = progress < 0.3 ? progress / 0.3 : 1 - (progress - 0.3) / 0.7;
          const grad = ctx.createLinearGradient(
            ss.trail[0].x, ss.trail[0].y,
            ss.x, ss.y
          );
          grad.addColorStop(0, `hsla(${ss.hue}, 80%, 80%, 0)`);
          grad.addColorStop(0.5, `hsla(${ss.hue}, 80%, 75%, ${trailOpacity * 0.4})`);
          grad.addColorStop(1, `hsla(${ss.hue}, 90%, 90%, ${trailOpacity * 0.8})`);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(ss.x, ss.y, 3, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${ss.hue}, 90%, 90%, ${trailOpacity})`;
          ctx.fill();
        }

        if (ss.life > ss.maxLife || ss.x > canvas.width + 50 || ss.y > canvas.height + 50) {
          shootingStars.splice(i, 1);
        }
      }

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      clearInterval(meteorInterval);
      clearInterval(showerInterval);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouse);
    };
  }, [initStars, initConstellations, spawnShootingStar, tier]);

  // Don't render on low tier
  if (tier === 'low') return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ opacity: tier === 'mid' ? 0.7 : 0.85 }}
      aria-hidden="true"
    />
  );
}
