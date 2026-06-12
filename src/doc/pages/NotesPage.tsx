import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FAQS } from '../../lib/data';
import { DocHeading } from '../Sheet';

export default function NotesPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div>
      <DocHeading
        no="§ 7"
        title="Application Notes — Frequently Asked"
        lead="Operational questions answered before installation. Expand any note for the full text."
      />

      <ul>
        {FAQS.map((f, i) => {
          const isOpen = open === i;
          const panelId = `note-panel-${i}`;
          const btnId = `note-button-${i}`;
          return (
            <li key={f.q} className="doc-row">
              <h3>
                <button
                  id={btnId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="group flex w-full items-baseline gap-4 py-3.5 text-left"
                >
                  <span className="doc-section-no shrink-0">7.{i + 1}</span>
                  <span className={`flex-1 text-[14px] font-semibold ${isOpen ? 'text-print-blue' : 'text-print-ink group-hover:text-print-blue'} transition-colors`}>
                    {f.q}
                  </span>
                  <span
                    className="shrink-0 font-mono text-[13px] text-print-faint"
                    aria-hidden="true"
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.21, 0.6, 0.35, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="pb-4 pl-[3.4rem] pr-8 text-[13px] leading-relaxed text-print-muted">
                      {f.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
