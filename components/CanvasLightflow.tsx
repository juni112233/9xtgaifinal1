"use client";

import React, { useEffect, useRef } from "react";

interface Props {
  className?: string;
  speed?: number; // base progression speed
  density?: number; // particles along ribbon
  ribbonOpacity?: number; // opacity for the wide ribbon stroke
}

const COLORS = [
  "rgb(99,102,241)", // indigo-500
  "rgb(168,85,247)", // purple-500
  "rgb(236,72,153)", // pink-500
];

const CanvasLightflow: React.FC<Props> = ({ className = "", speed = 0.0026, density = 120, ribbonOpacity = 0.06 }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const tRef = useRef<number>(0);
  const parallax = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const pausedRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d", { alpha: true })!;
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
      // trail persistence on dark backgrounds using multiply
      const rect = (canvas.parentElement || document.body).getBoundingClientRect();
      ctx.globalCompositeOperation = 'multiply';
      ctx.fillStyle = 'rgba(3,6,23,0.06)';
      ctx.fillRect(0, 0, rect.width, rect.height);
      ctx.globalCompositeOperation = 'screen';
    };

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;

      resize();
      fog();

      // use screen for strong additive glow on dark bg
      ctx.globalCompositeOperation = 'screen';

      // draw a broad diagonal ribbon stroke in the background
      ctx.save();
      const rect = (canvas.parentElement || document.body).getBoundingClientRect();
      const w2 = rect.width;
      const h2 = rect.height;
      const grad = ctx.createLinearGradient(0, 0, w2, 0);
      grad.addColorStop(0, 'rgba(99,102,241,1)');
      grad.addColorStop(1, 'rgba(236,72,153,1)');
      ctx.lineWidth = 28;
      ctx.strokeStyle = grad;
      ctx.globalAlpha = ribbonOpacity;
      ctx.beginPath();
      const pts = 24;
      for (let i = 0; i <= pts; i++) {
        const p = i / pts;
        const x = p * w2;
        const y = h2 - p * h2 + Math.sin((tRef.current + p) * 3) * 22;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
      const count = Math.max(90, Math.min(140, density));
      const t = tRef.current;

      // lerp parallax target
      parallax.current.x += (parallax.current.tx - parallax.current.x) * 0.08;
      parallax.current.y += (parallax.current.ty - parallax.current.y) * 0.08;

      const ox = w * 0.5 + parallax.current.x * 16;
      const oy = h * 0.4 + parallax.current.y * 16;

      for (let i = 0; i < count; i++) {
        const p = i / count;
        // parametric diagonal ribbon using sine/cosine
        const angle = t * 2 + p * Math.PI * 2;
        const rx = Math.cos(angle * 0.7) * (w * 0.28);
        const ry = Math.sin(angle) * (h * 0.18);
        const x = ox + rx + p * 30; // slow drift
        const y = oy + ry + Math.sin(angle * 0.5) * 6;
        const baseR = 1.4 + Math.random() * 0.6;
        const r = Math.max(1.0, baseR);
        const color = COLORS[(i + Math.floor(t * 120)) % COLORS.length];
        ctx.save();
        ctx.beginPath();
        ctx.globalAlpha = 0.14 + Math.random() * 0.06;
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

    const onMouse = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      parallax.current.tx = nx;
      parallax.current.ty = ny;
    };
    const onVisibility = () => { pausedRef.current = document.hidden; };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouse, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    if (!prefersReduced) {
      rafRef.current = requestAnimationFrame(step);
    } else {
      // draw a single still frame (ribbon + some particles) and stop
      draw();
    }

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouse as any);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [density, speed]);

  return (
    <canvas ref={canvasRef} className={`absolute inset-0 w-full h-full pointer-events-none ${className}`} aria-hidden />
  );
};

export default CanvasLightflow;
