"use client";

import React from "react";

interface Props {
  className?: string;
  count?: number;
}

const defaultParticles = [
  { left: "10%", top: "20%", size: 80, dur: "16s", delay: "0s" },
  { left: "25%", top: "60%", size: 120, dur: "22s", delay: "-4s" },
  { left: "40%", top: "35%", size: 70, dur: "18s", delay: "-2s" },
  { left: "55%", top: "15%", size: 100, dur: "24s", delay: "-6s" },
  { left: "68%", top: "55%", size: 90, dur: "20s", delay: "-3s" },
  { left: "82%", top: "28%", size: 110, dur: "26s", delay: "-8s" },
  { left: "15%", top: "75%", size: 60, dur: "19s", delay: "-5s" },
  { left: "72%", top: "78%", size: 80, dur: "21s", delay: "-1s" },
];

/**
 * Subtle light orbs drifting behind hero text.
 * - Very low opacity, radial gradient
 * - CSS-only animation, reduced-motion respected
 */
const HeroParticles: React.FC<Props> = ({ className = "", count = 8 }) => {
  const particles = defaultParticles.slice(0, count);

  return (
    <div className={`${className} pointer-events-none`} aria-hidden>
      {particles.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full opacity-10 blur-2xl particle-anim"
          style={
            {
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              background:
                "radial-gradient(closest-side, rgba(255,255,255,0.9), rgba(255,255,255,0.0))",
              animationDuration: p.dur,
              animationDelay: p.delay,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};

export default HeroParticles;

