'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ReactNode, Children } from 'react';

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  staggerChildren?: boolean;
}

const AnimatedSection = ({ children, className = '', delay = 0, staggerChildren = false }: AnimatedSectionProps) => {
  const prefersReducedMotion = useReducedMotion();

  if (staggerChildren) {
    const container = {
      hidden: { opacity: 0 },
      show: {
        opacity: 1,
        transition: { staggerChildren: 0.08, delayChildren: delay },
      },
    };
    const item = prefersReducedMotion
      ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.4 } } }
      : { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

    const kids = Children.toArray(children);
    return (
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-50px' }}
        className={className}
      >
        {kids.map((child, idx) => (
          <motion.div key={idx} variants={item}>
            {child}
          </motion.div>
        ))}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedSection;
