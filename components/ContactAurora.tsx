"use client";

import React, { useEffect, useRef } from "react";

type Props = {
  className?: string;
  density?: number; // number of glow blobs
  speed?: number; // animation speed factor
};

export default function ContactAurora({ className = "", density = 10, speed = 0.002 }: Props) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true })!;
    const DPR = Math.min(2, window.devicePixelRatio || 1);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0; let running = true; let t = 0;

    const blobs = Array.from({ length: density }).map((_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 140 + Math.random() * 220,
      hue: 265 + (i % 3) * 30, // indigo→violet→pink
      phase: Math.random() * Math.PI * 2,
    }));

    const resize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      canvas.width = Math.floor(w * DPR);
      canvas.height = Math.floor(h * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    };

    const frame = () => {
      if (!running) return;
      t += speed;
      const w = canvas.clientWidth, h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = 'rgba(2,0,14,0.25)';
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      blobs.forEach((b, i) => {
        const px = (b.x * w) + Math.sin(t + b.phase + i) * 60;
        const py = (b.y * h) + Math.cos(t * 0.8 + b.phase + i) * 40;
        const g = ctx.createRadialGradient(px, py, 0, px, py, b.r);
        const alpha = 0.08;
        const c = (hue:number,a:number)=>`hsla(${hue},90%,60%,${a})`;
        g.addColorStop(0, c(b.hue, alpha));
        g.addColorStop(1, c(b.hue, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, b.r, 0, Math.PI * 2);
        ctx.fill();
      });
      raf = requestAnimationFrame(frame);
    };

    const onVis = () => { running = document.visibilityState === 'visible'; if (running && !reduced) raf = requestAnimationFrame(frame); else cancelAnimationFrame(raf); };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', onVis);
    if (!reduced) raf = requestAnimationFrame(frame); else frame();

    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); document.removeEventListener('visibilitychange', onVis); };
  }, [density, speed]);

  return (
    <div className={`absolute inset-0 z-[3] pointer-events-none ${className}`} aria-hidden>
      <canvas ref={ref} className="w-full h-full" />
    </div>
  );
}

