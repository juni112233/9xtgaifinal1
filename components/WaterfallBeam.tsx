"use client";

import React, { useEffect, useRef } from 'react';

interface Props { anchorIds: string[]; className?: string; }

export default function WaterfallBeam({ anchorIds, className = '' }: Props) {
  const beamRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const yRef = useRef<number>(0);

  const positionBeam = () => {
    const beam = beamRef.current; if (!beam) return;
    const section = beam.closest('section'); if (!section) return;
    const firstEl = document.getElementById(anchorIds[0] || '');
    const secRect = section.getBoundingClientRect();
    const beamWidth = Math.max(180, Math.min(220, Math.floor(window.innerWidth * 0.14)));
    beam.style.width = `${beamWidth}px`;
    let left = secRect.width / 2 - beamWidth / 2;
    if (firstEl) {
      const r = firstEl.getBoundingClientRect();
      const centerX = r.left + r.width / 2;
      left = centerX - secRect.left - beamWidth / 2;
    }
    beam.style.left = `${Math.round(left)}px`;
  };

  useEffect(() => {
    positionBeam();
    const onResize = () => positionBeam();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (prefersReduced) return;
    let raf: number;
    const loop = () => {
      const beam = beamRef.current; if (!beam) return;
      // continuous background flow to simulate pouring
      yRef.current += 0.6;
      beam.style.backgroundPositionY = `${yRef.current}px`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [prefersReduced]);

  // Scroll parallax
  // No additional translateY parallax needed for continuous flow; reduced-motion keeps static

  // Bloom-on-hit toggle on intersect
  useEffect(() => {
    const cards = document.querySelectorAll<HTMLElement>('.service-card');
    if (cards.length === 0) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const el = entry.target as HTMLElement;
        if (entry.isIntersecting) {
          el.classList.add('active');
          setTimeout(() => el.classList.remove('active'), 900);
        }
      });
    }, { threshold: 0.6 });
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={beamRef}
      className={`absolute left-1/2 top-0 -translate-x-1/2 h-full w-[240px] rounded-full blur-[50px] opacity-90 mix-blend-screen pointer-events-none shimmer-slow ${className}`}
      style={{
        backgroundImage:
          'linear-gradient(180deg, rgba(255,255,255,0.45) 0%, rgba(168,85,247,0.40) 25%, rgba(236,72,153,0.50) 50%, rgba(99,102,241,0.45) 75%, rgba(255,255,255,0.35) 100%)',
        backgroundSize: '100% 400%',
        boxShadow: '0 0 120px rgba(236,72,153,0.60), 0 0 180px rgba(139,92,246,0.50)'
      }}
      aria-hidden
    >
      {/* optional shimmer */}
    </div>
  );
}
