"use client";

import React, { useEffect, useRef } from "react";

type Props = {
  className?: string;
  particles?: number; // 200–300
  latticeAlpha?: number; // 0.06–0.14
  rippleMax?: number; // px radius
  rippleDuration?: number; // ms
};

export default function LightLattice({
  className = "",
  particles = 240,
  latticeAlpha = 0.1,
  rippleMax = 220,
  rippleDuration = 850,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const cvs = canvasRef.current; if (!cvs) return;
    const ctx = cvs.getContext("2d", { alpha: true })!;
    const DPR = Math.min(2, window.devicePixelRatio || 1);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0; let running = true;

    const state = {
      w: 0, h: 0, t: 0,
      parallaxX: 0, parallaxY: 0,
      centerX: 0, centerY: 0,
      // ripple uniforms
      rippleStart: 0,
      rippleX: 0,
      rippleY: 0,
      // particles
      parts: [] as { a:number; r:number; s:number; hue:number }[],
    };

    const resize = () => {
      state.w = cvs.clientWidth;
      state.h = cvs.clientHeight;
      cvs.width = Math.floor(state.w * DPR);
      cvs.height = Math.floor(state.h * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      state.centerX = state.w / 2; state.centerY = state.h / 2;
    };

    // init particles in orbit
    const seedParticles = () => {
      state.parts = [];
      for (let i = 0; i < particles; i++) {
        state.parts.push({
          a: Math.random() * Math.PI * 2,
          r: 30 + Math.random() * Math.min(state.w, state.h) * 0.35,
          s: 0.002 + Math.random() * 0.004,
          hue: 265 + Math.random() * 60, // indigo→pink band
        });
      }
    };

    const drawLattice = () => {
      // triangular lattice with slight warp
      const cols = Math.ceil(state.w / 60) + 2;
      const rows = Math.ceil(state.h / 60) + 2;
      const step = 60;
      const t = state.t * 0.002;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.lineWidth = 1;
      for (let y = -1; y < rows; y++) {
        for (let x = -1; x < cols; x++) {
          const px = x * step + (y % 2 ? step * 0.5 : 0) + state.parallaxX * 6;
          const py = y * step + state.parallaxY * 6;
          const wx = px + Math.sin((x + y) * 0.35 + t) * 8;
          const wy = py + Math.cos((x - y) * 0.35 + t) * 8;
          const hue = 265 + ((x + y) % 6) * 12; // indigo→violet range
          ctx.strokeStyle = `hsla(${hue}, 90%, 60%, ${latticeAlpha})`;
          // connect to neighbors to form triangles
          ctx.beginPath();
          ctx.moveTo(wx, wy);
          ctx.lineTo(wx + step * 0.5, wy + step);
          ctx.lineTo(wx - step * 0.5, wy + step);
          ctx.closePath();
          ctx.stroke();
        }
      }
      ctx.restore();
    };

    const drawParticles = () => {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (const p of state.parts) {
        p.a += p.s;
        const rr = p.r + Math.sin(state.t * 0.001 + p.a) * 2;
        const x = state.centerX + Math.cos(p.a) * rr + state.parallaxX * 4;
        const y = state.centerY + Math.sin(p.a) * rr + state.parallaxY * 4;
        ctx.beginPath();
        ctx.arc(x, y, 1.2, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 90%, 65%, 0.35)`;
        ctx.shadowBlur = 6;
        ctx.shadowColor = `hsla(${p.hue}, 90%, 65%, 0.6)`;
        ctx.fill();
      }
      ctx.restore();
    };

    const drawRipple = () => {
      if (!state.rippleStart) return;
      const age = performance.now() - state.rippleStart;
      if (age > rippleDuration) { state.rippleStart = 0; return; }
      const k = age / rippleDuration;
      const radius = k * rippleMax;
      const alpha = 0.35 * (1 - k);
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const g = ctx.createRadialGradient(state.rippleX, state.rippleY, Math.max(1, radius * 0.6), state.rippleX, state.rippleY, radius);
      g.addColorStop(0, `rgba(236,72,153,${alpha})`);
      g.addColorStop(1, `rgba(236,72,153,0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(state.rippleX, state.rippleY, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const drawFrame = () => {
      state.t += 1;
      ctx.clearRect(0, 0, state.w, state.h);
      // very subtle background tint to prevent banding
      ctx.fillStyle = "rgba(2,0,14,0.25)";
      ctx.fillRect(0, 0, state.w, state.h);
      drawLattice();
      drawParticles();
      drawRipple();
    };

    const loop = () => {
      if (!running) return;
      drawFrame();
      raf = requestAnimationFrame(loop);
    };

    // pointer parallax
    const onPointerMove = (e: PointerEvent) => {
      const rect = cvs.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      state.parallaxX = Math.max(-1, Math.min(1, nx)) * 8 / DPR; // ~±8px
      state.parallaxY = Math.max(-1, Math.min(1, ny)) * 8 / DPR;
    };

    // ripple trigger from work-card hover
    const onRipple = (ev: Event) => {
      const e = ev as CustomEvent<{ x:number; y:number }>; // section coordinates
      const rect = cvs.getBoundingClientRect();
      state.rippleX = e.detail.x - rect.left;
      state.rippleY = e.detail.y - rect.top;
      state.rippleStart = performance.now();
    };

    const onVisibility = () => {
      running = document.visibilityState === 'visible';
      if (running && !reduce) raf = requestAnimationFrame(loop); else cancelAnimationFrame(raf);
    };

    resize();
    seedParticles();
    window.addEventListener('resize', resize, { passive:true });
    window.addEventListener('pointermove', onPointerMove, { passive:true });
    window.addEventListener('work-lattice-ripple', onRipple as any); // custom event
    document.addEventListener('visibilitychange', onVisibility);
    if (!reduce) raf = requestAnimationFrame(loop); else drawFrame();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('work-lattice-ripple', onRipple as any);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [particles, latticeAlpha, rippleMax, rippleDuration]);

  return (
    <div className={`absolute inset-0 z-[4] pointer-events-none ${className}`} aria-hidden>
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
}

