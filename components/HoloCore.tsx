"use client";

import React, { forwardRef, useImperativeHandle, useRef } from "react";

export interface HoloCoreHandle { setParallax: (dx: number, dy: number) => void }

interface Props {
  className?: string;
  size?: number; // px
}

const HoloCore = forwardRef<HoloCoreHandle, Props>(({ className = "", size = 160 }, ref) => {
  const mdSize = 240;
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useImperativeHandle(ref, () => ({
    setParallax: (dx: number, dy: number) => {
      const clampedX = Math.max(-6, Math.min(6, dx));
      const clampedY = Math.max(-6, Math.min(6, dy));
      if (wrapRef.current) {
        wrapRef.current.style.transform = `translate3d(${clampedX}px, ${clampedY}px, 0)`;
      }
    }
  }));

  return (
    <div
      ref={wrapRef}
      className={`pointer-events-none opacity-40 md:opacity-45 ${className}`}
      aria-hidden
      style={{ width: size, height: size }}
    >
      {/* background glow */}
      <div className="absolute inset-0 rounded-full" style={{
        background: 'radial-gradient(closest-side, rgba(147,51,234,0.35), rgba(147,51,234,0) 70%)'
      }} />
      <svg
        className="relative block mx-auto animate-spin-slow"
        width={mdSize} height={mdSize} viewBox="0 0 240 240"
        role="img" aria-hidden
      >
        <defs>
          <linearGradient id="holoStroke" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#f472b6" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.6" />
          </linearGradient>
          <filter id="softBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="1.2" />
          </filter>
        </defs>

        {/* outer ring */}
        <circle cx="120" cy="120" r="92" stroke="url(#holoStroke)" strokeWidth="2.5" fill="none" filter="url(#softBlur)" />

        {/* inner dashed ring */}
        <circle cx="120" cy="120" r="64" stroke="url(#holoStroke)" strokeWidth="1.5" fill="none" strokeDasharray="6 10">
          <animate attributeName="stroke-dashoffset" from="0" to="-512" dur="14s" repeatCount="indefinite" />
        </circle>

        {/* central glyph - abstract knot */}
        <g opacity="0.6">
          <path d="M120 92 C100 110, 100 130, 120 148 C140 130, 140 110, 120 92 Z" fill="#a78bfa" fillOpacity="0.25" />
          <path d="M120 92 C140 110, 140 130, 120 148 C100 130, 100 110, 120 92 Z" fill="#f472b6" fillOpacity="0.20" />
          <circle cx="120" cy="120" r="10" fill="#60a5fa" fillOpacity="0.35" />
        </g>
      </svg>
      {/* subtle breathing for glow */}
      <div className="absolute inset-0 rounded-full animate-pulse-slow" style={{
        background: 'radial-gradient(closest-side, rgba(99,102,241,0.25), rgba(99,102,241,0) 70%)'
      }} />
    </div>
  );
});

HoloCore.displayName = 'HoloCore';

export default HoloCore;
