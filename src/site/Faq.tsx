import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FAQS } from '../lib/data';

/** Hairline accordion, left-aligned, mono indices — no cards. */
export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative mt-28 scroll-mt-24 sm:mt-36">
      <div className="mx-auto max-w-page px-5 sm:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="con-index"
        >
          04 / field notes — faq
        </motion.h2>

        <div className="mt-10 max-w-3xl border-t border-white/[0.08]">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-baseline gap-4 py-5 text-left"
                >
                  <span className="font-mono text-[11px] tabular-nums text-slate-600">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`flex-1 font-display text-base font-semibold transition-colors sm:text-lg ${
                      isOpen ? 'text-cyan-200' : 'text-slate-200'
                    }`}
                  >
                    {f.q}
                  </span>
                  <span
                    className={`font-mono text-sm text-slate-500 transition-transform duration-300 ${
                      isOpen ? 'rotate-45 text-cyan-300' : ''
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-6 pl-[34px] leading-relaxed text-slate-400">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
