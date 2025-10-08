"use client";

import React, { useEffect, useRef } from "react";

type Props = {
  sectionSelector?: string;
  cardIds?: string[];
  className?: string;
};

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

export default function WaterfallBeamPro({
  sectionSelector = "#services-root",
  cardIds = ["svc-web", "svc-app", "svc-ads"],
  className = "",
}: Props) {
  const beamRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const section = document.querySelector(sectionSelector) as HTMLElement | null;
    const beam = beamRef.current;
    if (!section || !beam) return;

    // Anchor X to first card center
    const first = document.getElementById(cardIds[0]);
    const rect = first?.getBoundingClientRect();
    const secRect = section.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 - secRect.left : secRect.width / 2;
    beam.style.left = `${x}px`;

    // Continuous vertical flow
    let y = -window.innerHeight; // start above
    let raf = 0;
    const flow = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      y += reduceMotion ? 0 : 0.8; // filmic pace
      const limit = section.offsetHeight * 6;
      if (y > limit) y = -window.innerHeight;
      beam.style.transform = `translate(-50%, ${y + scrollY * 0.03}px)`;
      raf = requestAnimationFrame(flow);
    };
    raf = requestAnimationFrame(flow);

    // Bloom triggers when beam overlaps cards
    const cards = cardIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    const checkHits = () => {
      const beamCenterX = x + (parseFloat(getComputedStyle(beam).width) || 220) * 0.0; // center line
      const beamCenterY = y + window.scrollY;
      cards.forEach((card) => {
        const r = card.getBoundingClientRect();
        const cardTop = r.top + window.scrollY;
        const cardBottom = cardTop + r.height;
        const cardLeft = r.left + window.scrollX;
        const cardRight = cardLeft + r.width;
        const withinY = beamCenterY >= cardTop && beamCenterY <= cardBottom;
        const withinX = beamCenterX >= cardLeft && beamCenterX <= cardRight;
        if (withinY && withinX) {
          const localX = clamp((beamCenterX - cardLeft) / r.width, 0, 1) * 100;
          card.style.setProperty("--beam-x", `${localX}%`);
          card.classList.add("svc-hit");
          setTimeout(() => card.classList.remove("svc-hit"), 900);
        }
      });
    };

    let hitRaf = 0;
    const hitLoop = () => {
      if (!reduceMotion) checkHits();
      hitRaf = requestAnimationFrame(hitLoop);
    };
    hitRaf = requestAnimationFrame(hitLoop);

    // Keep X centered on first card when resizing
    const onResize = () => {
      const firstRect = document.getElementById(cardIds[0])?.getBoundingClientRect();
      const sRect = section.getBoundingClientRect();
      const nx = firstRect ? firstRect.left + firstRect.width / 2 - sRect.left : sRect.width / 2;
      beam.style.left = `${nx}px`;
    };
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(hitRaf);
      window.removeEventListener("resize", onResize);
    };
  }, [sectionSelector, cardIds]);

  return (
    <div
      ref={beamRef}
      aria-hidden
      className={`pointer-events-none absolute top-0 z-[8] h-[600vh] w-[220px] -translate-x-1/2 rounded-[9999px] blur-[70px] mix-blend-screen ${className}`}
      style={{
        background:
          "linear-gradient(180deg, rgba(255,255,255,0.42) 0%, rgba(139,92,246,0.42) 25%, rgba(236,72,153,0.48) 50%, rgba(99,102,241,0.42) 75%, rgba(255,255,255,0.36) 100%)",
        boxShadow:
          "0 0 110px rgba(236,72,153,0.45), 0 0 160px rgba(139,92,246,0.35), inset 0 0 80px rgba(255,255,255,0.15)",
      }}
    />
  );
}

