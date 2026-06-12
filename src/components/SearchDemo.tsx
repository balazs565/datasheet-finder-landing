import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { DEMO_SEARCHES } from '../lib/data';
import { Icon } from './Icon';

type Phase = 'typing' | 'searching' | 'results';

const TYPE_MS = 42;
const SEARCH_MS = 650;
const HOLD_MS = 3200;

/**
 * Realistic browser-window mockup with a continuously running search demo:
 * a query types itself, a brief "searching" state, then ranked official
 * results stagger in — cycling through real enterprise hardware queries.
 */
export default function SearchDemo() {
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
    <div className="glass-strong relative overflow-hidden" role="img" aria-label="Demonstration of Datasheet Finder instantly finding official documentation for enterprise hardware">
      {/* Browser chrome */}
      <div className="flex items-center gap-3 border-b border-white/[0.07] bg-white/[0.02] px-4 py-3">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg bg-ink-950/60 px-3 py-1.5 text-xs text-slate-500">
          <svg viewBox="0 0 24 24" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="5" y="10" width="14" height="10" rx="2" />
            <path d="M8 10V7a4 4 0 0 1 8 0v3" />
          </svg>
          <span className="truncate">vendor-portal.example.com/quote/Q-2026-1187</span>
        </div>
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-blue-500 to-cyan-400 text-[10px] font-extrabold text-ink-950 shadow-glow">
          DF
        </span>
      </div>

      {/* Popup body */}
      <div className="p-4 sm:p-5">
        {/* Search box */}
        <div className="flex items-center gap-3 rounded-xl border border-cyan-300/25 bg-ink-950/70 px-4 py-3 shadow-[0_0_0_3px_rgba(34,211,238,0.06)]">
          <Icon name="search" className="h-5 w-5 shrink-0 text-cyan-300" strokeWidth={2} />
          <p className="min-w-0 flex-1 truncate font-mono text-sm text-slate-200">
            {typed}
            {!reduced && <span className="ml-px inline-block h-4 w-[2px] translate-y-[3px] animate-caret bg-cyan-300" aria-hidden="true" />}
          </p>
          {phase === 'searching' ? (
            <span className="h-4 w-4 shrink-0 animate-spin-slow rounded-full border-2 border-cyan-300/30 border-t-cyan-300" aria-hidden="true" />
          ) : (
            <kbd className="hidden shrink-0 rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] font-semibold text-slate-500 sm:inline">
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
                  <p className="text-[11px] font-medium text-slate-500">
                    Official documentation · <span className="text-cyan-300/90">{current.vendor}</span>
                  </p>
                  <p className="text-[11px] font-semibold text-emerald-400/90">Found in 2.4s</p>
                </div>
                <ul className="space-y-2">
                  {current.results.map((r, i) => (
                    <motion.li
                      key={r.title}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1, duration: 0.35, ease: 'easeOut' }}
                      className="group flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.03] px-3.5 py-2.5 transition-colors hover:border-cyan-300/25 hover:bg-white/[0.05]"
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                          r.type === 'PDF'
                            ? 'bg-blue-500/15 text-sky-300'
                            : r.type === 'Specs'
                              ? 'bg-cyan-400/15 text-cyan-300'
                              : 'bg-indigo-500/15 text-indigo-300'
                        }`}
                      >
                        <Icon name={r.type === 'PDF' ? 'pdf' : 'document'} className="h-4 w-4" strokeWidth={1.8} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[13px] font-semibold text-slate-100">
                          {r.title}
                        </span>
                        <span className="flex items-center gap-1.5 text-[11px] text-slate-500">
                          <Icon name="check" className="h-3 w-3 text-emerald-400" strokeWidth={2.5} />
                          {r.source}
                          {r.size && <span className="text-slate-600">· {r.size}</span>}
                        </span>
                      </span>
                      <span className="shrink-0 rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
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
                <p className="text-xs">
                  {phase === 'searching' ? 'Searching official sources…' : 'Highlight a product to begin'}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Glow under the mockup */}
      <div className="pointer-events-none absolute -bottom-20 left-1/2 h-40 w-3/4 -translate-x-1/2 rounded-full bg-cyan-400/15 blur-3xl" aria-hidden="true" />
    </div>
  );
}
