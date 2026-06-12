import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { DEMO_SEARCHES } from '../lib/data';
import { Icon } from '../components/Icon';

type Phase = 'typing' | 'searching' | 'results';

const TYPE_MS = 42;
const SEARCH_MS = 650;
const HOLD_MS = 3200;

/**
 * The live search showcase, console-styled: a query types itself, a brief
 * "searching" state, then ranked official results stagger in — cycling
 * through real enterprise hardware. Vendor names live here (and only here).
 */
export default function SearchPanel() {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState(reduced ? DEMO_SEARCHES[0].query : '');
  const [phase, setPhase] = useState<Phase>(reduced ? 'results' : 'typing');
  const timers = useRef<number[]>([]);

  const current = DEMO_SEARCHES[index];

  useEffect(() => {
    if (reduced) return; // static first query + results, no loop
    const schedule = (fn: () => void, ms: number) => {
      timers.current.push(window.setTimeout(fn, ms));
    };

    if (phase === 'typing') {
      if (typed.length < current.query.length) {
        schedule(() => setTyped(current.query.slice(0, typed.length + 1)), TYPE_MS);
      } else {
        schedule(() => setPhase('searching'), 350);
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
    <div
      className="con-panel cut-tr relative"
      role="img"
      aria-label="Demonstration of Datasheet Finder instantly finding official documentation for enterprise hardware"
    >
      {/* Console header strip */}
      <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-2.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
          live search · looping
        </span>
        <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-400/90">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" aria-hidden="true" />
          official sources
        </span>
      </div>

      <div className="p-4 sm:p-5">
        {/* Query line */}
        <div className="flex items-center gap-3 border border-cyan-300/25 bg-ink-950/70 px-4 py-3">
          <Icon name="search" className="h-4 w-4 shrink-0 text-cyan-300" strokeWidth={2} />
          <p className="min-w-0 flex-1 truncate font-mono text-sm text-slate-200">
            {typed}
            {!reduced && (
              <span
                className="ml-px inline-block h-4 w-[2px] translate-y-[3px] animate-caret bg-cyan-300"
                aria-hidden="true"
              />
            )}
          </p>
          {phase === 'searching' ? (
            <span
              className="h-4 w-4 shrink-0 animate-spin-slow rounded-full border-2 border-cyan-300/30 border-t-cyan-300"
              aria-hidden="true"
            />
          ) : (
            <kbd className="hidden shrink-0 border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-500 sm:inline">
              Ctrl ⇧ F
            </kbd>
          )}
        </div>

        {/* Results */}
        <div className="mt-3 min-h-[218px] sm:min-h-[226px]">
          <AnimatePresence mode="wait">
            {phase === 'results' && (
              <motion.div
                key={current.query}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
              >
                <div className="mb-2 flex items-center justify-between px-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
                    vendor: <span className="text-cyan-300/90">{current.vendor}</span>
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-400/90">
                    found in 2.4s
                  </p>
                </div>
                <ul className="space-y-1.5">
                  {current.results.map((r, i) => (
                    <motion.li
                      key={r.title}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1, duration: 0.35, ease: 'easeOut' }}
                      className="group flex items-center gap-3 border-l-2 border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5 transition-colors hover:border-cyan-300/60 hover:bg-white/[0.05]"
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center ${
                          r.type === 'PDF'
                            ? 'bg-blue-500/15 text-sky-300'
                            : r.type === 'Specs'
                              ? 'bg-cyan-400/15 text-cyan-300'
                              : 'bg-teal-500/15 text-teal-300'
                        }`}
                      >
                        <Icon
                          name={r.type === 'PDF' ? 'pdf' : 'document'}
                          className="h-4 w-4"
                          strokeWidth={1.8}
                        />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-display text-[13px] font-semibold text-slate-100">
                          {r.title}
                        </span>
                        <span className="flex items-center gap-1.5 text-[11px] text-slate-500">
                          <Icon name="check" className="h-3 w-3 text-emerald-400" strokeWidth={2.5} />
                          {r.source}
                          {r.size && <span className="text-slate-600">· {r.size}</span>}
                        </span>
                      </span>
                      <span className="shrink-0 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                        {r.type}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            )}
            {phase !== 'results' && (
              <motion.div
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.12 } }}
                className="flex h-[218px] flex-col items-center justify-center gap-3 text-slate-600"
              >
                <Icon name="document" className="h-8 w-8 opacity-50" />
                <p className="font-mono text-[11px] uppercase tracking-[0.14em]">
                  {phase === 'searching' ? 'searching official sources…' : 'highlight a product to begin'}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
