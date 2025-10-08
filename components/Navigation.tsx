'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import clsx from 'clsx';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Work', href: '/work' },
    { name: 'Contact', href: '/contact' }
  ];

  return (
    <header
      className={clsx(
        'fixed top-0 inset-x-0 z-50',
        isScrolled
          ? 'backdrop-blur-md bg-slate-900/70 border-b border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.35)]'
          : 'backdrop-blur-md bg-transparent border-b border-white/10'
      )}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Brand */}
          <Link href="/" className="font-semibold tracking-tight text-white flex-shrink-0">
            9XTG AI Digital Marketing
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={clsx(
                    'relative text-white/80 hover:text-white transition-colors font-medium whitespace-nowrap',
                    'after:content-[""] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-indigo-500 after:via-purple-500 after:to-pink-500 after:transition-all after:duration-300',
                    active && 'text-white after:w-full'
                  )}
                >
                  {link.name}
                </Link>
              );
            })}
            <Link
              href="/contact"
              className="rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(168,85,247,0.35)] hover:scale-[1.03] hover:shadow-[0_0_28px_rgba(168,85,247,0.5)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2"
            >
              Start a project
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 -mr-2 text-white"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
          >
            {isOpen ? <X size={24} className="text-white" /> : <Menu size={24} className="text-white" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="mobile-nav"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="lg:hidden mt-2 border border-white/10 bg-slate-900/70 backdrop-blur-md shadow-2xl rounded-2xl"
            >
              <div className="py-4">
                {navLinks.map((link) => {
                  const active = pathname === link.href;
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      className={clsx(
                        'block px-4 py-3 text-lg text-white/80 hover:text-white transition-colors relative',
                        'after:content-[""] after:absolute after:left-4 after:-bottom-0.5 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-indigo-500 after:via-purple-500 after:to-pink-500 after:transition-all after:duration-300 hover:after:w-[calc(100%-2rem)]',
                        active && 'text-white after:w-[calc(100%-2rem)]'
                      )}
                      onClick={() => setIsOpen(false)}
                    >
                      {link.name}
                    </Link>
                  );
                })}
                <div className="pt-2 px-4 pb-4">
                  <Link
                    href="/contact"
                    onClick={() => setIsOpen(false)}
                    className="w-full inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-4 py-3 text-sm font-semibold text-white shadow-[0_0_20px_rgba(168,85,247,0.35)] hover:scale-[1.03] hover:shadow-[0_0_28px_rgba(168,85,247,0.5)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2"
                  >
                    Start a project
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navigation;
