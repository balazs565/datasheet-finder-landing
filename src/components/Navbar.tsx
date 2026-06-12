import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { STORE_URL } from '../lib/data';
import { Icon } from './Icon';

const NAV_LINKS = [
  { label: 'Features', href: '#solution' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className={`mx-auto flex max-w-page items-center justify-between gap-4 px-5 transition-all duration-300 sm:px-8 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div
          className={`absolute inset-0 border-b transition-all duration-300 ${
            scrolled
              ? 'border-white/[0.06] bg-ink-950/70 backdrop-blur-xl'
              : 'border-transparent bg-transparent'
          }`}
          aria-hidden="true"
        />

        <a href="#hero" className="relative z-10 flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 text-sm font-extrabold text-ink-950 shadow-glow">
            DF
          </span>
          <span className="text-[15px] font-bold tracking-tight text-slate-100">
            Datasheet Finder
          </span>
        </a>

        <nav className="relative z-10 hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-slate-400 transition-colors hover:text-cyan-300"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href={STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-10 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-400 px-4 py-2 text-sm font-semibold text-ink-950 transition-all hover:shadow-glow"
        >
          <Icon name="chrome" className="h-4 w-4" strokeWidth={2} />
          <span className="hidden sm:inline">Add to Chrome</span>
          <span className="sm:hidden">Install</span>
        </a>
      </div>
    </motion.header>
  );
}
