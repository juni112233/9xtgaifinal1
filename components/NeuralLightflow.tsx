"use client";

import React, { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

export interface NeuralHandle { setParallax: (dx: number, dy: number) => void }

interface Props {
  className?: string;
  speed?: number;
  density?: number;
  ribbonOpacity?: number;
}

const COLORS = [
  'rgb(99,102,241)',  // indigo
  'rgb(139,92,246)',  // violet
  'rgb(236,72,153)',  // pink
];

const NeuralLightflow = forwardRef<NeuralHandle, Props>(({ className = "", speed = 0.0026, density = 120, ribbonOpacity = 0.07 }, ref) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const tRef = useRef<number>(0);
  const parallax = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const pausedRef = useRef(false);

  useImperativeHandle(ref, () => ({
    setParallax: (dx: number, dy: number) => {
      parallax.current.tx = dx / 12; // small scaling applied internally
      parallax.current.ty = dy / 12;
    }
  }));

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d', { alpha: true })!;
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const rect = (canvas.parentElement || document.body).getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.floor(rect.width * dpr);
      const ch = Math.floor(rect.height * dpr);
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
        canvas.style.width = `${Math.floor(rect.width)}px`;
        canvas.style.height = `${Math.floor(rect.height)}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };
    resize();

    const fog = () => {
      const rect = (canvas.parentElement || document.body).getBoundingClientRect();
      ctx.globalCompositeOperation = 'multiply';
      ctx.fillStyle = 'rgba(3,6,23,0.06)';
      ctx.fillRect(0, 0, rect.width, rect.height);
      ctx.globalCompositeOperation = 'screen';
    };

    const draw = () => {
      const rect = (canvas.parentElement || document.body).getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      resize();
      fog();

      // diagonal ribbon stroke
      ctx.save();
      const grad = ctx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, 'rgba(99,102,241,1)');
      grad.addColorStop(1, 'rgba(236,72,153,1)');
      ctx.lineWidth = 28;
      ctx.strokeStyle = grad;
      ctx.globalAlpha = ribbonOpacity;
      ctx.beginPath();
      const pts = 24;
      for (let i = 0; i <= pts; i++) {
        const p = i / pts;
        const x = p * w;
        const y = h - p * h + Math.sin((tRef.current + p) * 3) * 22;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();

      // particles
      ctx.globalCompositeOperation = 'screen';
      const count = Math.max(100, Math.min(150, density));
      const t = tRef.current;
      parallax.current.x += (parallax.current.tx - parallax.current.x) * 0.08;
      parallax.current.y += (parallax.current.ty - parallax.current.y) * 0.08;
      const ox = w * 0.5 + parallax.current.x * 12;
      const oy = h * 0.4 + parallax.current.y * 12;

      for (let i = 0; i < count; i++) {
        const p = i / count;
        const angle = t * 2 + p * Math.PI * 2;
        const rx = Math.cos(angle * 0.7) * (w * 0.28);
        const ry = Math.sin(angle) * (h * 0.18);
        const x = ox + rx + p * 28;
        const y = oy + ry + Math.sin(angle * 0.5) * 6;
        const r = 1.6 + Math.random() * 0.6;
        const color = COLORS[(i + Math.floor(t * 120)) % COLORS.length];
        ctx.save();
        ctx.beginPath();
        ctx.globalAlpha = 0.10 + Math.random() * 0.06;
        ctx.shadowBlur = 6;
        ctx.shadowColor = color;
        ctx.fillStyle = color;
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.globalCompositeOperation = 'source-over';
    };

    const step = () => {
      if (!pausedRef.current) {
        tRef.current += speed;
        draw();
      }
      rafRef.current = requestAnimationFrame(step);
    };

    const onVisibility = () => { pausedRef.current = document.hidden; };
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);

    if (!prefersReduced) {
      rafRef.current = requestAnimationFrame(step);
    } else {
      draw(); // static frame
    }

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [density, speed, ribbonOpacity]);

  return <canvas ref={canvasRef} className={`absolute inset-0 pointer-events-none ${className}`} aria-hidden />;
});

NeuralLightflow.displayName = 'NeuralLightflow';

export default NeuralLightflow;

