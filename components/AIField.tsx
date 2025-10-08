"use client";

import React, { useEffect, useRef } from "react";

interface Props {
  className?: string;
  density?: number; // approx particles per 10,000 px^2
  speed?: number; // base velocity multiplier
}

type Particle = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  color: string;
};

const BRAND_COLORS = [
  "rgba(99,102,241,0.12)", // indigo-500
  "rgba(168,85,247,0.12)", // purple-500
  "rgba(236,72,153,0.10)", // pink-500
];

const AIField: React.FC<Props> = ({ className = "", density = 0.0012, speed = 0.3 }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const dprRef = useRef<number>(1);
  const pausedRef = useRef<boolean>(false);
  const mouseParallax = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d", { alpha: true })!;

    const prefersReduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const setSize = () => {
      const { clientWidth, clientHeight } = canvas.parentElement || document.body;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      dprRef.current = dpr;
      canvas.width = Math.max(1, Math.floor(clientWidth * dpr));
      canvas.height = Math.max(1, Math.floor(clientHeight * dpr));
      canvas.style.width = `${clientWidth}px`;
      canvas.style.height = `${clientHeight}px`;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
      initParticles();
    };

    const initParticles = () => {
      const width = canvas.clientWidth || 1;
      const height = canvas.clientHeight || 1;
      const area = width * height;
      // particles count between ~80–120 for typical hero sizes
      const target = Math.max(60, Math.min(160, Math.floor(area * density)));
      const particles: Particle[] = [];
      for (let i = 0; i < target; i++) {
        const r = 10 + Math.random() * 28; // soft orb radius
        const dir = Math.random() * Math.PI * 2;
        const sp = (Math.random() * 0.4 + 0.2) * speed * (prefersReduced ? 0.4 : 1);
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r,
          vx: Math.cos(dir) * sp,
          vy: Math.sin(dir) * sp,
          color: BRAND_COLORS[(Math.random() * BRAND_COLORS.length) | 0],
        });
      }
      particlesRef.current = particles;
    };

    const draw = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      const offsetX = mouseParallax.current.x * 12; // subtle parallax
      const offsetY = mouseParallax.current.y * 8;

      for (const p of particlesRef.current) {
        const x = p.x + offsetX;
        const y = p.y + offsetY;
        const g = ctx.createRadialGradient(x, y, 0, x, y, p.r);
        // inner bright, quick falloff
        g.addColorStop(0, p.color);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = 'source-over';
    };

    const step = () => {
      if (!pausedRef.current) {
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;
        for (const p of particlesRef.current) {
          p.x += p.vx;
          p.y += p.vy;
          // soft wrap
          if (p.x < -p.r) p.x = width + p.r;
          if (p.x > width + p.r) p.x = -p.r;
          if (p.y < -p.r) p.y = height + p.r;
          if (p.y > height + p.r) p.y = -p.r;
        }
        draw();
      }
      rafRef.current = requestAnimationFrame(step);
    };

    const onVisibility = () => {
      pausedRef.current = document.hidden;
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / rect.width; // -0.5..0.5
      const dy = (e.clientY - cy) / rect.height;
      mouseParallax.current.x = dx * 0.05; // toned parallax
      mouseParallax.current.y = dy * 0.04;
    };

    setSize();
    window.addEventListener("resize", setSize);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    if (!prefersReduced) {
      rafRef.current = requestAnimationFrame(step);
    } else {
      draw(); // render once for reduced motion
    }

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", setSize);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("mousemove", onMouseMove as any);
    };
  }, [density, speed]);

  return (
    <canvas
      ref={canvasRef}
      className={`${className} pointer-events-none`} aria-hidden
    />
  );
};

export default AIField;

