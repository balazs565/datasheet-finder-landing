import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { STORE_URL } from '../lib/data';
import { Icon } from './Icon';
import SearchDemo from './SearchDemo';

const VENDORS = ['Dell', 'HPE', 'Lenovo', 'Cisco', 'Fortinet', 'Juniper', 'Konica Minolta', 'APC'];

export default function Hero() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  // Mouse-reactive parallax for the hero lighting + mockup.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 20 });
  const sy = useSpring(my, { stiffness: 50, damping: 20 });
  const glowX = useTransform(sx, (v) => v * 40);
  const glowY = useTransform(sy, (v) => v * 30);
  const cardX = useTransform(sx, (v) => v * -12);
  const cardY = useTransform(sy, (v) => v * -8);

  const onPointerMove = (e: React.PointerEvent) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set(((e.clientX - rect.left) / rect.width - 0.5) * 2);
    my.set(((e.clientY - rect.top) / rect.height - 0.5) * 2);
  };

  return (
    <section
      id="hero"
      ref={ref}
      onPointerMove={onPointerMove}
      className="relative overflow-hidden pb-20 pt-36 sm:pb-28 sm:pt-44"
    >
      {/* Dynamic lighting behind the hero content */}
      <motion.div
        style={{ x: glowX, y: glowY }}
        className="pointer-events-none absolute left-1/2 top-10 -z-10 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(56,189,248,0.16),rgba(59,130,246,0.07)_55%,transparent)] blur-2xl"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-page grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        {/* Copy */}
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <span className="eyebrow">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan-300" />
              </span>
              Free Chrome Extension for IT Professionals
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.21, 0.6, 0.35, 1] }}
            className="mt-6 text-balance text-[2.6rem] font-extrabold leading-[1.08] tracking-tight text-slate-50 sm:text-6xl lg:text-[4.1rem]"
          >
            Find Official <span className="text-gradient">Datasheets</span> in Seconds
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.21, 0.6, 0.35, 1] }}
            className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-slate-400 lg:mx-0"
          >
            Stop wasting time searching through manufacturer websites, outdated PDFs, and endless
            Google results. Datasheet Finder helps IT professionals instantly locate official
            technical documentation directly from Chrome.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28, ease: [0.21, 0.6, 0.35, 1] }}
            className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start"
          >
            <a href={STORE_URL} target="_blank" rel="noopener noreferrer" className="btn-primary w-full sm:w-auto">
              <Icon name="chrome" className="h-5 w-5" strokeWidth={2} />
              Install Chrome Extension
            </a>
            <a href="#how-it-works" className="btn-secondary w-full sm:w-auto">
              <Icon name="play" className="h-4 w-4" strokeWidth={2} />
              Watch Demo
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-10"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
              Tuned for enterprise vendors
            </p>
            <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 lg:justify-start">
              {VENDORS.map((v) => (
                <li key={v} className="text-sm font-semibold tracking-wide text-slate-500 transition-colors hover:text-slate-300">
                  {v}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Live demo mockup */}
        <motion.div
          initial={{ opacity: 0, y: 36, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.21, 0.6, 0.35, 1] }}
          style={reduced ? undefined : { x: cardX, y: cardY }}
          className="relative mx-auto w-full max-w-xl"
        >
          <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-blue-500/15 via-transparent to-cyan-400/15 blur-2xl" aria-hidden="true" />
          <SearchDemo />
        </motion.div>
      </div>
    </section>
  );
}
