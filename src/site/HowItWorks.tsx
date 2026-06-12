import { motion } from 'framer-motion';
import { STEPS } from '../lib/data';

/**
 * Three steps as a staggered, left-anchored ledger — each row indents one
 * column further, joined by a hairline spine. No cards, no grid of tiles.
 */
export default function HowItWorks() {
  return (
    <section id="workflow" className="relative mt-28 scroll-mt-24 sm:mt-36">
      <div className="mx-auto max-w-page px-5 sm:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="con-index"
        >
          02 / operating procedure
        </motion.h2>

        <div className="relative mt-12 max-w-3xl">
          {/* Spine */}
          <span
            className="absolute bottom-6 left-[7px] top-2 w-px bg-gradient-to-b from-cyan-300/40 via-white/10 to-transparent"
            aria-hidden="true"
          />
          <ol className="space-y-12">
            {STEPS.map((s, i) => (
              <motion.li
                key={s.step}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="relative pl-12 sm:pl-14"
                style={{ marginLeft: `${i * 2.5}rem` }}
              >
                <span
                  className="absolute left-0 top-1 h-[15px] w-[15px] border border-cyan-300/60 bg-ink-950"
                  aria-hidden="true"
                >
                  <span className="absolute inset-[3px] bg-cyan-300/70" />
                </span>
                <p className="font-mono text-[11px] font-medium tracking-[0.22em] text-cyan-300/80">
                  step {s.step}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-slate-100 sm:text-2xl">
                  {s.title}
                </h3>
                <p className="mt-2 max-w-md leading-relaxed text-slate-400">{s.desc}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
