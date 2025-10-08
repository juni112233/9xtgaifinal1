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
  "Performance SEO",
  "Brand Identity",
  "UX/UI",
  "Analytics",
];

interface Props {
  className?: string;
}

/**
 * Low-opacity, continuous marquee of service phrases for the hero background.
 * - Duplicated content for seamless loop
 * - Uppercase, tracking-wide, responsive sizes
 * - Edge fade via CSS mask-image
 * - Respects prefers-reduced-motion via CSS (animation disabled)
 */
const HeroServicesMarquee: React.FC<Props> = ({ className = "" }) => {
  const text = services.join(" • ");

  return (
    <div
      aria-hidden="true"
      className={
        `${className} pointer-events-none w-[200%] h-full opacity-10 md:opacity-[0.15] ` +
        `[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]`
      }
    >
      {/* Marquee track centered vertically */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2">
        <div className="marquee flex whitespace-nowrap blur-[1px]">
          <span className="uppercase tracking-wide font-medium text-xs md:text-sm lg:text-base text-gray-900">
            {text}
          </span>
          <span className="uppercase tracking-wide font-medium text-xs md:text-sm lg:text-base text-gray-900 ml-12">
            {text}
          </span>
        </div>
      </div>
    </div>
  );
};

export default HeroServicesMarquee;
