import { useMemo, useRef, useState } from 'react';
import { useMotionValueEvent, useScroll } from 'framer-motion';
import { DocContext, useMediaQuery, usePrefersReducedMotion } from './DocContext';
import BlueprintBG from './BlueprintBG';
import PageShell from './PageShell';
import CoverPage from './pages/CoverPage';
import ScopePage from './pages/ScopePage';
import ProblemPage from './pages/ProblemPage';
import SpecsPage from './pages/SpecsPage';
import OperationPage from './pages/OperationPage';
import PerformancePage from './pages/PerformancePage';
import FieldNotesPage from './pages/FieldNotesPage';
import NotesPage from './pages/NotesPage';
import OrderingPage from './pages/OrderingPage';
import { DOC_META, STORE_URL } from '../lib/data';

const PAGES = [
  { id: 'cover', title: 'Cover — Product Brief', short: 'Cover', el: <CoverPage /> },
  { id: 'scope', title: '§1 Scope of Coverage', short: 'Scope', el: <ScopePage /> },
  { id: 'problem', title: '§2 Problem Statement', short: 'Problem', el: <ProblemPage /> },
  { id: 'specs', title: '§3 Functional Specifications', short: 'Specs', el: <SpecsPage /> },
  { id: 'operation', title: '§4 Operating Procedure', short: 'Operation', el: <OperationPage /> },
  { id: 'performance', title: '§5 Performance Characteristics', short: 'Performance', el: <PerformancePage /> },
  { id: 'field-reports', title: '§6 Field Application Reports', short: 'Reports', el: <FieldNotesPage /> },
  { id: 'faq', title: '§7 Application Notes — FAQ', short: 'FAQ', el: <NotesPage /> },
  { id: 'ordering', title: '§8 Ordering Information', short: 'Ordering', el: <OrderingPage /> },
];

export default function DocApp() {
  const reduced = usePrefersReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const flip = !reduced && isDesktop;
  const total = PAGES.length;

  const docRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: docRef, offset: ['start start', 'end end'] });

  const [current, setCurrent] = useState(0);
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setCurrent(Math.min(total - 1, Math.max(0, Math.round(v * (total - 1)))));
  });

  const ctx = useMemo(
    () => ({
      progress: scrollYProgress,
      flip,
      total,
      goTo: (index: number) => {
        if (flip) {
          window.scrollTo({
            top: index * window.innerHeight,
            behavior: reduced ? 'auto' : 'smooth',
          });
        } else {
          document.getElementById(PAGES[index].id)?.scrollIntoView({
            behavior: reduced ? 'auto' : 'smooth',
          });
        }
      },
    }),
    [scrollYProgress, flip, total, reduced],
  );

  return (
    <DocContext.Provider value={ctx}>
      <a
        href="#cover"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-14 focus:z-[100] focus:bg-paper-100 focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:text-print-ink"
      >
        Skip to content
      </a>

      <BlueprintBG />

      {/* Document-viewer toolbar */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-blueprint-950/80 backdrop-blur-md">
        <div className="flex items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center border border-slate-500 font-mono text-[10px] font-bold text-slate-200" aria-hidden="true">
              DF
            </span>
            <p className="truncate font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
              <span className="font-semibold text-slate-200">Datasheet Finder</span>
              <span className="hidden sm:inline">
                {' '}— {DOC_META.docNo} · Rev {DOC_META.rev}
              </span>
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-4">
            <p className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500 md:block" aria-live="polite">
              Sheet <span className="text-cyan-300">{String(current + 1).padStart(2, '0')}</span> /{' '}
              {String(total).padStart(2, '0')}
            </p>
            <a
              href={STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-cyan-300/40 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-cyan-300 transition-colors hover:bg-cyan-300/10"
              style={{ borderRadius: 2 }}
            >
              Install
            </a>
          </div>
        </div>
      </header>

      {/* Sheet index — right rail (flip mode only) */}
      {flip && (
        <nav
          className="fixed right-4 top-1/2 z-40 -translate-y-1/2"
          aria-label="Document sheets"
        >
          <ol className="flex flex-col gap-1">
            {PAGES.map((p, i) => (
              <li key={p.id}>
                <button
                  type="button"
                  onClick={() => ctx.goTo(i)}
                  aria-label={`Go to sheet ${i + 1}: ${p.title}`}
                  aria-current={current === i ? 'true' : undefined}
                  className={`group flex w-full items-center justify-end gap-2 px-1 py-0.5 font-mono text-[10px] tracking-[0.12em] transition-colors ${
                    current === i ? 'text-cyan-300' : 'text-slate-600 hover:text-slate-300'
                  }`}
                >
                  <span className="opacity-0 transition-opacity group-hover:opacity-100">
                    {p.short}
                  </span>
                  <span className={`h-px transition-all ${current === i ? 'w-6 bg-cyan-300' : 'w-3.5 bg-slate-600 group-hover:bg-slate-300'}`} />
                  <span>{String(i + 1).padStart(2, '0')}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>
      )}

      <main ref={docRef} className="relative z-10">
        {PAGES.map((p, i) => (
          <PageShell key={p.id} index={i} id={p.id} title={p.title}>
            {p.el}
          </PageShell>
        ))}
      </main>
    </DocContext.Provider>
  );
}
