import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { DEMO_SEARCHES } from '../lib/data';

type Phase = 'typing' | 'searching' | 'results';

const TYPE_MS = 42;
const SEARCH_MS = 700;
const HOLD_MS = 3400;

/**
 * "FIG. 1 — LIVE RETRIEVAL TRACE": the hero demo restyled as a figure inside
 * the datasheet. A query types itself, sources are scanned, and official
 * results print line by line like a terminal log on paper.
 */
export default function TraceDemo() {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState(reduced ? DEMO_SEARCHES[0].query : '');
  const [phase, setPhase] = useState<Phase>(reduced ? 'results' : 'typing');
  const timers = useRef<number[]>([]);

  const current = DEMO_SEARCHES[index];

  useEffect(() => {
    if (reduced) return;
    const schedule = (fn: () => void, ms: number) => {
      timers.current.push(window.setTimeout(fn, ms));
    };
    if (phase === 'typing') {
      if (typed.length < current.query.length) {
        schedule(() => setTyped(current.query.slice(0, typed.length + 1)), TYPE_MS);
      } else {
        schedule(() => setPhase('searching'), 320);
      }
    } else if (phase === 'searching') {
      schedule(() => setPhase('results'), SEARCH_MS);
    } else {
      schedule(() => {
        setIndex((i) => (i + 1) % DEMO_SEARCHES.length);
        setTyped('');
        setPhase('typing');
      }, HOLD_MS);
    }
    return () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
  }, [phase, typed, current.query, reduced]);

  return (
    <figure
      className="border border-print-line bg-[#fbfaf6]"
      style={{ borderRadius: 2 }}
      role="img"
      aria-label="Live demonstration: Datasheet Finder retrieving official documentation in seconds"
    >
      <figcaption className="flex items-center justify-between border-b border-print-line bg-paper-200/70 px-4 py-2">
        <span className="doc-label text-print-muted">Fig. 1 — Live retrieval trace</span>
        <span className="doc-label hidden sm:block">Hotkey: Ctrl+Shift+F</span>
      </figcaption>

      <div className="px-4 py-3.5 font-mono text-[12px] leading-[1.7] text-print-muted sm:px-5">
        {/* Query line */}
        <p className="flex items-baseline gap-2 whitespace-nowrap">
          <span className="select-none text-print-faint">&gt;</span>
          <span className="truncate font-semibold text-print-ink">
            find&nbsp;&quot;{typed}&quot;
          </span>
          {!reduced && (
            <span className="inline-block h-[13px] w-[7px] translate-y-[2px] animate-caret bg-print-ink" aria-hidden="true" />
          )}
        </p>

        {/* Status + results area, fixed height so the sheet never reflows */}
        <div className="mt-1 min-h-[148px] sm:min-h-[140px]">
          <AnimatePresence mode="wait">
            {phase === 'results' ? (
              <motion.div
                key={current.query}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.12 } }}
              >
                <p className="text-print-faint">
                  scanning official sources <span className="text-print-blue">··· done (2.4 s)</span>
                </p>
                {current.results.map((r, i) => (
                  <motion.p
                    key={r.title}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.12, duration: 0.3, ease: 'easeOut' }}
                    className="flex items-baseline gap-2 overflow-hidden whitespace-nowrap"
                  >
                    <span className="shrink-0 text-print-blue">[{i + 1}]</span>
                    <span className="shrink-0 font-medium text-print-ink">{r.source}</span>
                    <span className="truncate text-print-muted">{r.title}</span>
                    <span className="ml-auto hidden shrink-0 text-print-faint sm:inline">
                      {r.type}
                      {r.size ? ` ${r.size}` : ''}
                    </span>
                    <span className="shrink-0 font-semibold text-print-blue">✓</span>
                  </motion.p>
                ))}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.45, duration: 0.3 }}
                  className="mt-1 border-t border-print-hairline pt-1 text-print-faint"
                >
                  {current.results.length} results — official {current.vendor} sources prioritized
                </motion.p>
              </motion.div>
            ) : (
              <motion.p
                key="status"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.1 } }}
                className="text-print-faint"
              >
                {phase === 'searching' ? 'scanning official sources ···' : 'awaiting selection —'}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </figure>
  );
}
