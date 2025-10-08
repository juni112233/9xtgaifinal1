"use client";

import React from "react";

const services: string[] = [
  "Website Development",
  "Next.js",
  "Tailwind",
  "Application Development",
  "API Integrations",
  "AI Video",
  "Graphic Ads",
  "UX/UI",
  "Branding",
  "Analytics",
];

interface Props {
  className?: string;
}

/**
 * Curved, glowing services marquee for hero background.
 * - Two rows for depth (second mirrored + reverse)
 * - Gradient text, subtle glow, perspective tilt
 * - Edge fade via CSS mask-image, reduced-motion friendly
 */
const HeroServicesMarquee: React.FC<Props> = ({ className = "" }) => {
  const text = services.join(" • ");

  return (
    <div
      aria-hidden
      className={
        `${className} pointer-events-none w-[200%] h-full opacity-[0.15] md:opacity-[0.12] ` +
        `[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]`
      }
    >
      <div className="absolute inset-0" style={{ perspective: 800 as any }}>
        {/* Row A */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2" style={{ transform: 'rotateX(12deg)' }}>
          <div className="marquee flex whitespace-nowrap drop-shadow-[0_0_12px_rgba(168,85,247,0.25)]">
            <span className="uppercase tracking-wide font-medium text-xs md:text-sm lg:text-base bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-pink-400 to-purple-400">
              {text}
            </span>
            <span className="uppercase tracking-wide font-medium text-xs md:text-sm lg:text-base bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-pink-400 to-purple-400 ml-12">
              {text}
            </span>
          </div>
        </div>

        {/* Row B (mirrored, reverse) */}
        <div className="absolute left-0 top-[65%] -translate-y-1/2 opacity-50" style={{ transform: 'rotateX(12deg) scaleY(-1)' }}>
          <div className="marquee-reverse flex whitespace-nowrap drop-shadow-[0_0_10px_rgba(99,102,241,0.20)]">
            <span className="uppercase tracking-wide font-medium text-[0.7rem] md:text-xs lg:text-sm bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-indigo-400 to-pink-400">
              {text}
            </span>
            <span className="uppercase tracking-wide font-medium text-[0.7rem] md:text-xs lg:text-sm bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-indigo-400 to-pink-400 ml-12">
              {text}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroServicesMarquee;
