import { motion } from 'framer-motion';
import { STORE_URL } from '../lib/data';
import { Icon } from '../components/Icon';

/** Final CTA + footer in one left-anchored block. */
export default function Closing() {
  return (
    <>
      <section className="relative mt-28 sm:mt-40">
        <div className="mx-auto max-w-page px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="con-panel cut-bl relative overflow-hidden px-7 py-12 sm:px-12 sm:py-16"
          >
            {/* Faint oversized index in the corner */}
            <span
              className="pointer-events-none absolute -right-4 -top-10 select-none font-display text-[11rem] font-bold leading-none text-white/[0.03]"
              aria-hidden="true"
            >
              DF
            </span>

            <div className="grid grid-cols-12 items-end gap-y-10">
              <div className="col-span-12 lg:col-span-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-cyan-300/90">
                  install — 10 seconds, $0
                </p>
                <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold leading-tight tracking-tight text-slate-50 sm:text-5xl">
                  The next datasheet is a highlight away.
                </h2>
              </div>
              <div className="col-span-12 flex flex-wrap gap-4 lg:col-span-4 lg:justify-end">
                <a href={STORE_URL} target="_blank" rel="noreferrer" className="btn-con-primary">
                  <Icon name="chrome" className="h-4 w-4" strokeWidth={1.8} />
                  Add to Chrome
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="mt-20 border-t border-white/[0.08] py-8">
        <div className="mx-auto flex max-w-page flex-wrap items-center gap-x-8 gap-y-4 px-5 sm:px-8">
          <span className="flex items-center gap-2.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-tr-lg bg-cyan-300 font-display text-[10px] font-bold text-ink-950">
              DF
            </span>
            <span className="font-display text-sm font-semibold text-slate-300">
              Datasheet Finder
            </span>
          </span>
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            <a
              href={STORE_URL}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-500 transition-colors hover:text-cyan-200"
            >
              Chrome Web Store
            </a>
            <a
              href="mailto:tauriwownak@gmail.com"
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-500 transition-colors hover:text-cyan-200"
            >
              Contact
            </a>
            <a
              href="/classic.html"
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-600 transition-colors hover:text-cyan-200"
            >
              Classic site
            </a>
          </nav>
          <span className="ml-auto font-mono text-[11px] text-slate-600">
            © {new Date().getFullYear()} — free for IT professionals
          </span>
        </div>
      </footer>
    </>
  );
}
