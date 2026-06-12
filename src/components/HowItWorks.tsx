import { motion } from 'framer-motion';
import { STEPS } from '../lib/data';
import { Icon } from './Icon';
import { SectionHeading } from './Section';

/** Per-step miniature visuals for the animated workflow. */
function StepVisual({ index }: { index: number }) {
  if (index === 0) {
    // Highlighted text on a page
    return (
      <div className="space-y-2 font-mono text-[11px] leading-relaxed text-slate-500" aria-hidden="true">
        <p>Qty 4 — rack servers for the Q3 refresh:</p>
        <p>
          <motion.span
            initial={{ backgroundSize: '0% 100%' }}
            whileInView={{ backgroundSize: '100% 100%' }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, delay: 0.5, ease: 'easeInOut' }}
            className="rounded-sm px-0.5 text-cyan-200 [background:linear-gradient(rgba(34,211,238,0.25),rgba(34,211,238,0.25))_no-repeat]"
          >
            Dell PowerEdge R760
          </motion.span>{' '}
          2× Xeon Gold 6430
        </p>
        <p>incl. iDRAC9 Enterprise, 3Y ProSupport</p>
      </div>
    );
  }
  if (index === 1) {
    // Context menu
    return (
      <div className="rounded-lg border border-white/10 bg-ink-850/90 p-1.5 text-[11px] shadow-lg" aria-hidden="true">
        <p className="rounded-md px-2.5 py-1.5 text-slate-500">Copy</p>
        <motion.p
          initial={{ backgroundColor: 'rgba(34,211,238,0)' }}
          whileInView={{ backgroundColor: 'rgba(34,211,238,0.12)' }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4, delay: 0.9 }}
          className="flex items-center gap-2 rounded-md px-2.5 py-1.5 font-semibold text-cyan-200"
        >
          <span className="flex h-4 w-4 items-center justify-center rounded bg-gradient-to-br from-blue-500 to-cyan-400 text-[7px] font-extrabold text-ink-950">
            DF
          </span>
          Find datasheet for “Dell PowerEdge R760”
        </motion.p>
        <p className="rounded-md px-2.5 py-1.5 text-slate-500">Search the web…</p>
      </div>
    );
  }
  // Result row
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, delay: 1.2 }}
      className="flex items-center gap-3 rounded-xl border border-emerald-300/20 bg-emerald-400/[0.06] px-3.5 py-3"
      aria-hidden="true"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/15 text-sky-300">
        <Icon name="pdf" className="h-4 w-4" strokeWidth={1.8} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[12px] font-semibold text-slate-100">
          PowerEdge R760 Spec Sheet
        </span>
        <span className="flex items-center gap-1 text-[10px] text-emerald-300/90">
          <Icon name="check" className="h-3 w-3" strokeWidth={2.5} /> dell.com — official source
        </span>
      </span>
      <Icon name="external" className="h-3.5 w-3.5 text-slate-500" strokeWidth={2} />
    </motion.div>
  );
}

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-page px-5 sm:px-8">
        <SectionHeading
          eyebrow="How It Works"
          title="From highlight to datasheet in three steps"
          lead="No new tab. No portal logins. No query crafting. The entire workflow happens where you already are."
        />

        <div className="relative grid gap-6 lg:grid-cols-3 lg:gap-8">
          {/* Connector line (desktop) */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1.4, delay: 0.4, ease: 'easeInOut' }}
            className="absolute left-[16%] right-[16%] top-7 hidden h-px origin-left bg-gradient-to-r from-blue-500/50 via-cyan-300/50 to-emerald-300/50 lg:block"
            aria-hidden="true"
          />

          {STEPS.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.18, ease: 'easeOut' }}
              className="relative"
            >
              <div className="relative z-10 mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-300/25 bg-ink-900 font-mono text-lg font-bold text-cyan-300 shadow-glow">
                {s.step}
              </div>
              <div className="glass flex h-[calc(100%-4.75rem)] flex-col p-6">
                <h3 className="text-lg font-bold text-slate-50">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.desc}</p>
                <div className="mt-5 flex flex-1 items-end">
                  <div className="w-full">
                    <StepVisual index={i} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
