'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import AnimatedSection from '@/components/AnimatedSection';
import HeroServicesMarquee from '@/components/HeroServicesMarquee';
import AIField from '@/components/AIField';
import NeuralLightflow from '@/components/NeuralLightflow';
import HoloCore, { HoloCoreHandle } from '@/components/HoloCore';
import SpotlightField, { SpotlightHandle } from '@/components/SpotlightField';
import { useEffect, useRef } from 'react';
import siteCopy from '@/content/site-copy.json';
import { useReducedMotion } from 'framer-motion';

const HomePage = () => {
  const { home } = siteCopy;
  const neuralRef = useRef<any>(null);
  const holoRef = useRef<HoloCoreHandle | null>(null);
  const spotRef = useRef<SpotlightHandle | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(siteCopy.whatsapp.defaultMessage);
    window.open(`https://wa.me/${siteCopy.whatsapp.phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <div className="bg-white">
      <section
        className="relative overflow-hidden min-h-[70vh] md:min-h-[80vh] bg-gradient-to-b from-slate-950 via-indigo-950 to-black text-center"
        onMouseMove={(e) => {
          if (prefersReduced) return;
          const el = (e.currentTarget as HTMLElement);
          const rect = el.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const dx = (e.clientX - cx) / rect.width * 24; // scale small
          const dy = (e.clientY - cy) / rect.height * 24;
          neuralRef.current?.setParallax(dx, dy);
          holoRef.current?.setParallax(dx * 0.6, dy * 0.6);
          spotRef.current?.setPointer(e.clientX - rect.left, e.clientY - rect.top);
        }}
      >
        <NeuralLightflow ref={neuralRef} density={140} speed={0.003} ribbonOpacity={0.08} className="absolute inset-0 z-[2] pointer-events-none" />
        <AIField className="absolute inset-0 z-[1] pointer-events-none" />
        {/* Radial glow behind headline */}
        <div
          className="absolute inset-0 z-[3] pointer-events-none animate-[hueShift_10s_linear_infinite]"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(60% 50% at 50% 40%, rgba(99,102,241,0.5), rgba(147,51,234,0.30) 40%, transparent 70%)',
          }}
        />
        <HeroServicesMarquee className="absolute inset-x-0 top-[40%] z-[4] pointer-events-none w-full" />
        <SpotlightField ref={spotRef} className="absolute inset-0 z-[5]" />
        <HoloCore ref={holoRef} className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 z-[6] hue-shift-slower" />
        <div className="max-w-7xl mx-auto lg:px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 mx-auto max-w-5xl px-6 py-24 md:py-28 text-center"
          >
            <h1 className="text-[clamp(2.6rem,6vw,5rem)] font-extrabold leading-[1.1] tracking-tight text-white drop-shadow-[0_2px_25px_rgba(147,51,234,0.45)] mb-6 md:mb-8 px-2">
              {home.hero.title}
            </h1>
            <p className="text-white drop-shadow-[0_1px_10px_rgba(147,51,234,0.25)] max-w-2xl mx-auto mt-10 text-lg md:text-xl mb-8 md:mb-12 leading-relaxed px-2">
              {home.hero.subtitle}
            </p>

            <div className="flex flex-col md:flex-row gap-3 md:gap-4 justify-center mb-10 md:mb-12 px-4">
              <div
                ref={ctaRef}
                onMouseMove={(e) => {
                  const el = ctaRef.current;
                  if (!el) return;
                  const rect = el.getBoundingClientRect();
                  const x = e.clientX - (rect.left + rect.width / 2);
                  const y = e.clientY - (rect.top + rect.height / 2);
                  const max = 6;
                  const tx = Math.max(-max, Math.min(max, (x / (rect.width / 2)) * max));
                  const ty = Math.max(-max, Math.min(max, (y / (rect.height / 2)) * max));
                  el.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
                }}
                onMouseLeave={() => { if (ctaRef.current) ctaRef.current.style.transform = 'translate3d(0,0,0)'; }}
                className="relative will-change-transform transition-transform duration-200"
              >
                <Button asChild size="lg" className="animate-pulse-slow ring-1 ring-white/0 hover:ring-white/20 shadow-[0_0_18px_rgba(236,72,153,0.45)] hover:shadow-[0_0_26px_rgba(236,72,153,0.7)] bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:scale-[1.05] hover:shadow-[0_0_30px_rgba(168,85,247,0.45)] text-white font-semibold px-6 py-3 md:px-7 md:py-3.5 rounded-xl transition-all duration-500 ease-out focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent w-full md:w-auto">
                  <Link href="/contact">{home.hero.primaryCta}</Link>
                </Button>
              </div>
              <Button asChild size="lg" className="mt-4 inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/10 px-7 py-3.5 font-medium text-white/90 backdrop-blur-md shadow-[0_0_20px_rgba(147,51,234,0.25)] transition-all duration-500 hover:bg-white/15 hover:shadow-[0_0_30px_rgba(147,51,234,0.4)] w-full md:w-auto md:mt-0">
                <Link href="/work">{home.hero.secondaryCta}</Link>
              </Button>
            </div>

            <p className="text-base md:text-lg text-white/70 mt-10 px-4">
              {home.trust}
            </p>
          </motion.div>
        </div>
      </section>

      <AnimatedSection className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-indigo-950/40 to-slate-950 py-24 px-4 lg:px-6" staggerChildren>
        <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(80%_60%_at_50%_0%,rgba(147,51,234,0.25),transparent_60%)]" aria-hidden />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {(home.homeServices ?? home.values.map(v => ({ title: v.title, body: v.description })) ).map((service, index) => {
              const tech: string[] =
                service.title?.includes('Website') ? ['Next.js','Tailwind','SEO'] :
                service.title?.includes('Application') ? ['React','PWA','APIs'] :
                service.title?.includes('AI') ? ['AI Video','CGI','UGC'] : ['UX/UI','Branding','Analytics'];
              return (
                <div
                  key={index}
                  className="group relative rounded-2xl border border-white/15 bg-white/5 backdrop-blur-md p-0 shadow-[0_10px_30px_rgba(2,6,23,0.35)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_0_40px_rgba(168,85,247,0.25)] group-hover:[transform:perspective(1000px)_rotateX(1.5deg)] overflow-hidden"
                >
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500/30 via-purple-500/30 to-pink-500/30 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10" />
                  {service.image && (
                    <div className="relative overflow-hidden rounded-t-2xl">
                      <div className='absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-transparent' aria-hidden />
                      <div className="relative w-full h-40 md:h-44">
                        <Image
                          src={`/images/${service.image}`}
                          alt={service.title}
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  )}
                  <div className="p-6 md:p-7">
                    <h3 className="text-white font-semibold text-xl md:text-2xl tracking-tight">
                      {service.title}
                    </h3>
                    <p className="text-white/70 mt-2 leading-relaxed">
                      {service.body ?? ''}
                    </p>
                    <ul className='mt-4 flex flex-wrap gap-2'>
                      {tech.map((t) => (
                        <li key={t} className='text-xs text-white/80 bg-white/10 border border-white/20 rounded-full px-2.5 py-1'>
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="relative overflow-hidden bg-gradient-to-b from-slate-950 to-black py-28 px-4 lg:px-6" staggerChildren>
        <div className='absolute inset-0 bg-[radial-gradient(60%_35%_at_50%_0%,rgba(99,102,241,0.18),transparent_70%)]' aria-hidden />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center">
            <h2 className="text-white text-3xl md:text-4xl font-bold tracking-tight drop-shadow-[0_2px_20px_rgba(147,51,234,0.35)]">
              {home.process.title}
            </h2>
          </div>

          <div className="relative mt-12">
            <div className='pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-full w-[2px] md:w-full md:h-[2px] md:left-0 md:top-1/2 bg-gradient-to-r from-indigo-500/40 via-purple-500/40 to-pink-500/40 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)] md:[mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]' aria-hidden />
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
              {home.process.steps.map((step, index) => (
                <div key={index} className="transition-transform duration-500 will-change-transform hover:-translate-y-1 text-center">
                  <div className='mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-pink-500 text-white font-bold shadow-[0_0_30px_rgba(168,85,247,0.45)]'>
                    {index + 1}
                  </div>
                  <h3 className="mt-4 text-white font-semibold text-lg">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-white/70 leading-relaxed max-w-xs mx-auto">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>

      <section className="relative overflow-hidden py-28 text-center bg-gradient-to-b from-[#0a0b1a] via-[#0d0b2a] to-[#05060c] px-6">
        <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(60%_40%_at_30%_20%,rgba(99,102,241,0.35),transparent_60%)] animate-nebula-slow" />
        <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(50%_35%_at_70%_60%,rgba(236,72,153,0.25),transparent_65%)] animate-nebula-slower" />
        {/* Optional starfield texture; TODO: add tiny PNG to public/images/noise-stars.png */}
        <div className="absolute inset-0 z-0 pointer-events-none bg-[url('/images/noise-stars.png')] opacity-20 mix-blend-screen" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-white text-[clamp(2rem,5vw,3.25rem)] font-extrabold leading-tight tracking-tight drop-shadow-[0_2px_20px_rgba(147,51,234,0.35)]">
            {home.finalCta.title}
          </h2>
          <div className="mx-auto mt-4 h-px w-24 bg-gradient-to-r from-indigo-500/60 via-purple-500/60 to-pink-500/60" />
          <div className="mt-10 flex justify-center">
            <Button asChild className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-7 py-3.5 font-semibold text-white shadow-[0_0_30px_rgba(168,85,247,0.45)] transition-all duration-500 hover:scale-[1.05] hover:shadow-[0_0_45px_rgba(168,85,247,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2">
              <Link href="/contact">{home.finalCta.button}</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
