"use client";

import React, { useEffect, useRef } from "react";

/**
 * Aurora Curtain + Orbit Sparks
 * Lightweight Canvas2D ribbons + tiny sparks, additive blend.
 * Respects prefers-reduced-motion and pauses on tab hidden.
 */
export default function AuroraCurtain({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true })!;
    const DPR = Math.min(2, window.devicePixelRatio || 1);
    const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0; let running = true;

    const state = {
      t: 0,
      w: 0,
      h: 0,
      mouseX: 0.5,
      mouseY: 0.5,
      scrollParallax: 0,
      sparks: [] as { x:number;y:number;r:number;vx:number;vy:number;life:number }[],
    };

    const resize = () => {
      state.w = canvas.clientWidth;
      state.h = canvas.clientHeight;
      canvas.width = Math.floor(state.w * DPR);
      canvas.height = Math.floor(state.h * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    };

    const spawnSpark = () => {
      const x = Math.random() * state.w;
      const y = Math.random() * state.h;
      const r = 0.6 + Math.random() * 1.2;
      const vx = (Math.random() - 0.5) * 0.25;
      const vy = (Math.random() - 0.5) * 0.25;
      const life = 180 + Math.random() * 220;
      state.sparks.push({ x, y, r, vx, vy, life });
      if (state.sparks.length > 150) state.sparks.shift();
    };

    const drawRibbon = (offset=0, amp=80, hue=285, alpha=0.09) => {
      const { w, h, t, mouseX } = state;
      const cx = w * mouseX + Math.sin(t * 0.002 + offset) * 40;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = `hsla(${hue}, 90%, 60%, ${alpha})`;
      ctx.beginPath();
      const segments = 36;
      for (let i=0;i<=segments;i++){
        const py = (i/segments) * h;
        const phase = (i * 0.32) + t * 0.002 + offset;
        const px = cx + Math.sin(phase) * (amp + Math.cos(t * 0.001 + offset) * 18);
        if (i===0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
    };

    const drawSparks = () => {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (let i=0;i<2;i++) spawnSpark();
      state.sparks.forEach(s=>{
        s.x += s.vx;
        s.y += s.vy + 0.05;
        s.life -= 1;
        if (s.y > state.h + 10) s.y = -10;
        if (s.x > state.w + 10) s.x = -10;
        if (s.x < -10) s.x = state.w + 10;
        const a = Math.max(0, Math.min(1, s.life / 240));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
        ctx.fillStyle = `rgba(236,72,153,${0.25 * a})`;
        ctx.fill();
      });
      ctx.restore();
    };

    const loop = () => {
      if (!running) return;
      state.t += 1;
      const yShift = state.scrollParallax * 0.06;
      ctx.clearRect(0,0,state.w,state.h);
      ctx.fillStyle = "rgba(2,0,14,0.35)";
      ctx.fillRect(0,0,state.w,state.h);
      const hueBase = 265 + Math.sin(state.t * 0.001) * 6;
      drawRibbon(0.0 + yShift*0.02, 90, hueBase + 0, 0.10);
      drawRibbon(0.8 + yShift*0.02, 70, hueBase + 30, 0.10);
      drawRibbon(1.6 + yShift*0.02, 55, 330, 0.10);
      drawSparks();
      raf = requestAnimationFrame(loop);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      state.mouseX = (e.clientX - rect.left)/rect.width;
      state.mouseY = (e.clientY - rect.top)/rect.height;
    };
    const onScroll = () => { state.scrollParallax = window.scrollY || 0; };
    const onVisibility = () => {
      running = document.visibilityState === 'visible';
      if (running && !rm) raf = requestAnimationFrame(loop); else cancelAnimationFrame(raf);
    };

    resize();
    window.addEventListener('resize', resize, { passive:true });
    window.addEventListener('pointermove', onPointerMove, { passive:true });
    window.addEventListener('scroll', onScroll, { passive:true });
    document.addEventListener('visibilitychange', onVisibility);
    if (!rm) raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <div className={`absolute inset-0 z-[4] pointer-events-none ${className}`}>
      <canvas ref={ref} className="w-full h-full" />
    </div>
  );
}

