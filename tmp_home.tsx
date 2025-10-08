'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import AnimatedSection from '@/components/AnimatedSection';
import siteCopy from '@/content/site-copy.json';

const HomePage = () => {
  const { home } = siteCopy;

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(siteCopy.whatsapp.defaultMessage);
    window.open(`https://wa.me/${siteCopy.whatsapp.phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <div className="bg-white">
      <section className="pt-24 pb-16 px-4 sm:pt-32 sm:pb-20 md:pt-40 md:pb-32 lg:px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 sm:mb-8 leading-tight px-2">
              {home.hero.title}
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-600 mb-8 sm:mb-12 leading-relaxed px-2">
              {home.hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 sm:mb-16 px-4">
              <Button asChild size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-lg px-8 py-6 w-full sm:w-auto">
                <Link href="/contact">{home.hero.primaryCta}</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6 w-full sm:w-auto border-2">
                <Link href="/work">{home.hero.secondaryCta}</Link>
              </Button>
            </div>

            <p className="text-base sm:text-lg text-gray-500 px-4">
              {home.trust}
            </p>
          </motion.div>
        </div>
      </section>

      <AnimatedSection className="py-20 px-4 sm:py-24 md:py-32 lg:px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {home.values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <Card className="h-full border-gray-200 hover:border-indigo-200 hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-8">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 group-hover:text-indigo-600 transition-colors">
                      {value.title}
                    </h3>
                    <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-20 px-4 sm:py-24 md:py-32 lg:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16 md:mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 px-4">
              {home.process.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
            {home.process.steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 text-white rounded-full font-bold text-2xl mb-6">
                  {index + 1}
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-base sm:text-lg text-gray-600">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-20 px-4 sm:py-24 md:py-32 lg:px-6 bg-indigo-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-8 sm:mb-10 px-4">
            {home.finalCta.title}
          </h2>
          <Button asChild size="lg" className="bg-white text-indigo-600 hover:bg-gray-100 text-lg px-10 py-6">
            <Link href="/contact">{home.finalCta.button}</Link>
          </Button>
        </div>
      </AnimatedSection>
    </div>
  );
};

export default HomePage;
