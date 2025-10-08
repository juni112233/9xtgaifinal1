"use client";

import Link from 'next/link';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const onBackToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#070817] text-white/80">
      <div className="pointer-events-none absolute -top-10 left-1/2 h-20 w-[70%] -translate-x-1/2 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,rgba(236,72,153,0.25),transparent)] blur-2xl" aria-hidden />
      <div className="mx-auto max-w-6xl px-6 py-10 flex flex-col md:flex-row items-center md:items-baseline justify-between gap-6">
        <div className="font-semibold text-white">9XTG AI Digital Marketing</div>
        <div className="text-white/70 text-center md:text-left">Creative strategy that converts, visuals that stick.</div>
        <nav className="flex gap-6 text-sm">
          <Link href="/privacy" className="hover:text-white">Privacy</Link>
          <Link href="/terms" className="hover:text-white">Terms</Link>
          <a href="#" onClick={onBackToTop} className="hover:text-white">Back to top</a>
        </nav>
      </div>
      <div className="mx-auto max-w-6xl px-6 pb-8 text-xs text-white/50 text-center md:text-left">© {currentYear} 9XTG AI Digital Marketing. All rights reserved.</div>
    </footer>
  );
};

export default Footer;
