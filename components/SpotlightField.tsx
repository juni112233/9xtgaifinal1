"use client";

import React, { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

export interface SpotlightHandle {
  setPointer: (x: number, y: number) => void; // coordinates relative to canvas parent (px)
}

interface Props {
  className?: string;
}

const SpotlightField = forwardRef<SpotlightHandle, Props>(({ className = "" }, ref) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const spot = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const lastMoveRef = useRef<number>(Date.now());

  useImperativeHandle(ref, () => ({
    setPointer: (x: number, y: number) => {
      spot.current.tx = x;
      spot.current.ty = y;
      lastMoveRef.current = Date.now();
    },
  }));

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

    const draw = () => {
      const rect = (canvas.parentElement || document.body).getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      // Lerp spot center
      spot.current.x += (spot.current.tx - spot.current.x) * 0.10;
      spot.current.y += (spot.current.ty - spot.current.y) * 0.10;

      const now = Date.now();
      const idleMs = now - lastMoveRef.current;
      const idleFade = idleMs > 2000 ? 0.6 : 1; // reduce 40% after 2s idle

      // radial gradient spotlight
      const radius = Math.min(w, h) * (w < 640 ? 0.45 : 0.35) + 160; // ~280–520px
      const g = ctx.createRadialGradient(spot.current.x, spot.current.y, 0, spot.current.x, spot.current.y, radius);
      g.addColorStop(0, 'rgba(255,255,255,0.45)');
      g.addColorStop(0.6, 'rgba(255,255,255,0.18)');
      g.addColorStop(1, 'rgba(255,255,255,0)');

      ctx.globalCompositeOperation = 'overlay';
      ctx.globalAlpha = idleFade;
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    };

    const step = () => {
      draw();
      rafRef.current = requestAnimationFrame(step);
    };

    if (!prefersReduced) {
      rafRef.current = requestAnimationFrame(step);
    } else {
      // static soft radial at center
      const rect = (canvas.parentElement || document.body).getBoundingClientRect();
      spot.current = { x: rect.width / 2, y: rect.height / 2, tx: rect.width / 2, ty: rect.height / 2 };
      draw();
    }

    window.addEventListener('resize', resize);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className={`absolute inset-0 pointer-events-none ${className}`} aria-hidden />;
});

SpotlightField.displayName = 'SpotlightField';

export default SpotlightField;

