'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import AnimatedSection from '@/components/AnimatedSection';
import LightLattice from '@/components/LightLattice';
import siteCopy from '@/content/site-copy.json';

const WorkPage = () => {
  const { work } = siteCopy;
  return (
    <div className="bg-gradient-to-b from-[#070018] via-[#0a011e] to-[#120622] text-white">
      <section id="work-root" className="relative overflow-hidden bg-gradient-to-b from-[#070018] via-[#0a011e] to-[#120622] text-white pt-24 pb-16 px-4 sm:pt-32 sm:pb-20 md:pt-40 md:pb-24 lg:px-6">
        <LightLattice className="absolute inset-0" />
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-[5] text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white drop-shadow-[0_2px_20px_rgba(147,51,234,0.35)] mb-6 sm:mb-8 px-2">
              {work.intro.title}
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-white/80 leading-relaxed px-4">
              {work.intro.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      <AnimatedSection className="relative py-20 px-4 sm:py-24 md:py-32 lg:px-6" staggerChildren>
        <div className="max-w-7xl mx-auto relative z-[5]">
          <div className="space-y-20">
            {work.cases.map((caseItem, index) => {
              const imageFirst = index % 2 === 0; // 0,2 image left; 1 image right
              return (
                <motion.article
                  key={index}
                  className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center"
                  initial={{ opacity: 0, scale: 0.98, filter: 'blur(14px)' }}
                  whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.55, ease: 'easeOut' }}
                >
                  <div className={imageFirst ? '' : 'md:order-2'}>
                    <Card className="work-card h-full bg-white/5 border-white/15 backdrop-blur-md hover:border-white/30 transition-all duration-300 overflow-hidden">
                      <div
                        id={`case-${index+1}`}
                        className="relative overflow-hidden rounded-2xl"
                        style={{ aspectRatio: '4 / 3' }}
                        onMouseEnter={(e) => {
                          const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
                          const cx = rect.left + rect.width / 2;
                          const cy = rect.top + rect.height / 2 + window.scrollY;
                          const ev = new CustomEvent('work-lattice-ripple', { detail: { x: cx, y: cy } });
                          window.dispatchEvent(ev);
                        }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-transparent" aria-hidden />
                        <Image
                          src={`/images/${caseItem.image}`}
                          alt={caseItem.title}
                          fill
                          sizes="(min-width: 1024px) 50vw, 100vw"
                          className="object-cover"
                          priority={index === 0}
                        />
                      </div>
                    </Card>
                  </div>

                  <div className={imageFirst ? '' : 'md:order-1'}>
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-3 drop-shadow-[0_2px_20px_rgba(147,51,234,0.35)]">
                      {caseItem.title}
                    </h2>
                    <p className="text-lg md:text-xl text-white/80 mb-6">
                      {caseItem.outcome}
                    </p>
                    <div className="mt-4">
                      <Button asChild size="lg" className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:scale-[1.03] transition-transform duration-300 shadow-[0_0_30px_rgba(168,85,247,0.45)] text-white rounded-xl">
                        <Link href="/contact">Start a project</Link>
                      </Button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-20 px-4 sm:py-24 md:py-32 lg:px-6 bg-gradient-to-b from-[#0a0b1a] via-[#0d0b2a] to-[#05060c]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-8 sm:mb-10 px-4 drop-shadow-[0_2px_20px_rgba(147,51,234,0.35)]">
            {work.cta.title}
          </h2>
          <Button asChild size="lg" className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white hover:scale-[1.03] transition-transform duration-300 shadow-[0_0_30px_rgba(168,85,247,0.45)] text-lg px-10 py-6 rounded-xl">
            <Link href="/contact">{work.cta.buttonText}</Link>
          </Button>
        </div>
      </AnimatedSection>
    </div>
  );
};

export default WorkPage;
