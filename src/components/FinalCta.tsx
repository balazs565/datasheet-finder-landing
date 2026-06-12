import { motion } from 'framer-motion';
import { STORE_URL } from '../lib/data';
import { Icon } from './Icon';
import { Reveal } from './Section';

export default function FinalCta() {
  return (
    <section id="install" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-page px-5 sm:px-8">
        <div className="glass-strong relative overflow-hidden px-6 py-16 text-center sm:px-12 sm:py-24">
          {/* Lighting */}
          <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[560px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-[radial-gradient(closest-side,rgba(34,211,238,0.22),transparent)] blur-2xl" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/50 to-transparent" aria-hidden="true" />

          <Reveal>
            <h2 className="text-balance text-4xl font-extrabold tracking-tight text-slate-50 sm:text-5xl">
              Stop searching. <span className="text-gradient">Start finding.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-lg leading-relaxed text-slate-400">
              Join the IT professionals who never dig through manufacturer portals again. Free,
              lightweight, and ready in seconds.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <motion.a
              href={STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary mt-10 px-9 py-4 text-lg"
            >
              <Icon name="chrome" className="h-5 w-5" strokeWidth={2} />
              Install Datasheet Finder
            </motion.a>
            <p className="mt-5 text-xs font-medium text-slate-600">
              Free forever · No account required · Installs in under 10 seconds
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
