'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import AnimatedSection from '@/components/AnimatedSection';
import { Check } from 'lucide-react';
import siteCopy from '@/content/site-copy.json';
import WaterfallBeamPro from '@/components/WaterfallBeamPro';

const ServicesPage = () => {
  const { services } = siteCopy;
  return (
    <div className="bg-gradient-to-b from-[#070018] via-[#0a011e] to-[#120622] text-white">
      <section className="relative overflow-hidden pt-24 pb-16 px-4 sm:pt-32 sm:pb-20 md:pt-40 md:pb-24 lg:px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white drop-shadow-[0_2px_20px_rgba(147,51,234,0.35)] mb-6 sm:mb-8 px-2">
              {services.intro.title}
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-white/80 leading-relaxed px-4">
              {services.intro.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      <section id="services-root" className="relative overflow-hidden bg-gradient-to-b from-[#070018] via-[#0a011e] to-[#120622] text-white py-20 px-4 sm:py-24 md:py-32 lg:px-6">
        {/* Pro beam above bg, below content */}
        <WaterfallBeamPro className="absolute inset-0 z-[8] pointer-events-none" cardIds={["svc-web","svc-app","svc-ads"]} sectionSelector="#services-root" />
        <div className="relative z-[10] max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 gap-16 md:gap-20">
            {services.services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center"
              >
                <div className={(index % 2 === 1 ? 'lg:order-2 ' : '') + 'relative z-[11]'}>
                  <div id={index===0? 'svc-web' : index===1? 'svc-app' : 'svc-ads'} className="service-card relative aspect-video overflow-hidden rounded-2xl shadow-[0_0_40px_rgba(168,85,247,0.15)] transition-shadow">
                    <div className="relative w-full h-full">
                      <Image
                        src={`/images/${service.image}`}
                        alt={service.title}
                        fill
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="object-cover"
                        priority={index === 0}
                      />
                    </div>
                  </div>
                </div>

                <div className={(index % 2 === 1 ? 'lg:order-1 ' : '') + 'relative z-[13]'}>
                  <p className="text-sm font-semibold text-indigo-300 mb-2 uppercase tracking-wide">
                    {service.subtitle}
                  </p>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
                    {service.title}
                  </h2>
                  <ul className="space-y-4">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3">
                        <Check className="text-indigo-300 flex-shrink-0 mt-1" size={20} />
                        <span className="text-base sm:text-lg text-white/80">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <AnimatedSection className="py-20 px-4 sm:py-24 md:py-32 lg:px-6 bg-gradient-to-b from-[#0a0b1a] via-[#0d0b2a] to-[#05060c]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-8 sm:mb-10 px-4 drop-shadow-[0_2px_20px_rgba(147,51,234,0.35)]">
            {services.cta.buttonText}
          </h2>
          <Button asChild size="lg" className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white hover:scale-[1.03] transition-transform duration-300 shadow-[0_0_30px_rgba(168,85,247,0.45)] text-lg px-10 py-6 rounded-xl">
            <Link href="/contact">{services.cta.buttonText}</Link>
          </Button>
        </div>
      </AnimatedSection>
    </div>
  );
};

export default ServicesPage;
