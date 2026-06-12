import { motion } from 'framer-motion';
import { READOUTS, STORE_URL } from '../lib/data';
import { Icon } from '../components/Icon';
import SearchPanel from './SearchPanel';

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Asymmetric hero: copy hugs the left column, the live search console sits
 * offset on the right. No centered stack, no gradient headline.
 */
export default function Hero() {
  return (
    <section id="top" className="relative pt-32 sm:pt-36">
      <div className="mx-auto grid max-w-page grid-cols-12 gap-x-8 gap-y-14 px-5 sm:px-8">
        {/* Copy — left 6 columns */}
        <div className="col-span-12 lg:col-span-6 lg:pr-6">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-cyan-300/90"
          >
            Chrome extension · free · no account
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease }}
            className="mt-6 font-display text-[2.6rem] font-bold leading-[1.04] tracking-tight text-slate-50 sm:text-6xl"
          >
            Highlight a model number.
            <br />
            <span className="relative inline-block text-cyan-300">
              Get the official datasheet.
              <span
                className="absolute -bottom-2 left-0 h-px w-full bg-gradient-to-r from-cyan-300/70 to-transparent"
                aria-hidden="true"
              />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-slate-400"
          >
            Datasheet Finder turns any selected product name, SKU or part number into ranked,
            official technical documentation — spec sheets, manuals and EU DoCs — without ever
            opening a vendor portal.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a href={STORE_URL} target="_blank" rel="noreferrer" className="btn-con-primary">
              <Icon name="chrome" className="h-4 w-4" strokeWidth={1.8} />
              Add to Chrome
            </a>
            <a href="#film" className="btn-con-ghost">
              <Icon name="play" className="h-4 w-4" strokeWidth={1.8} />
              Watch the demo
            </a>
          </motion.div>

          {/* Inline readouts instead of a centered stats band */}
          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-14 flex max-w-xl divide-x divide-white/[0.08] border-y border-white/[0.08]"
          >
            {READOUTS.map((r) => (
              <div key={r.label} className="flex-1 px-4 py-4 first:pl-0">
                <dt className="sr-only">{r.label}</dt>
                <dd className="font-display text-2xl font-bold text-slate-100">{r.value}</dd>
                <dd className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
                  {r.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Search console — right, slightly dropped for asymmetry */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease }}
          className="col-span-12 lg:col-span-6 lg:mt-16"
        >
          <SearchPanel />
          <p className="mt-3 text-right font-mono text-[10px] uppercase tracking-[0.18em] text-slate-600">
            fig. 1 — live ranked retrieval
          </p>
        </motion.div>
      </div>
    </section>
  );
}
