import {
  lazy,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { drawHeroPrint, PAPER_STOCK } from './heroPrint';

const CrumpleCanvas = lazy(() => import('./CrumpleCanvas'));

gsap.registerPlugin(ScrollTrigger);

/**
 * PaperIntro — the landing sequence. The page itself, printed on dark paper
 * stock, sits crumpled into a ball on a black screen; scrolling (GSAP
 * ScrollTrigger, scrub: true, pinned for 260vh) unfolds it flat. The print
 * is a measured facsimile of the live hero DOM (heroPrint.ts), so at the
 * moment the sheet is flat every headline and button is already in its
 * final position — the DOM card simply fades in over its own reflection,
 * scales from 0.82 to full-bleed, and the intro floor dissolves into the
 * page's shared backdrop. No wash, no scribbles: the print IS the page.
 *
 * Timeline (progress 0 → 1):
 *   0.00–0.58  shader: ball → opening sheet → flat print
 *   0.58–0.70  handoff: hero card fades in over the identical print,
 *              canvas fades out beneath it
 *   0.74–0.97  card scales 0.82 → 1
 *   0.78–1.00  black floor lifts, card floor dissolves, corners square,
 *              nav fades in
 *
 * Skipped entirely (children render in normal flow) under
 * prefers-reduced-motion and on small screens.
 */
export default function PaperIntro({ children }: { children: ReactNode }) {
  // Decided once at first render — this is a client-only SPA.
  const [mode] = useState<'full' | 'plain'>(() =>
    typeof window !== 'undefined' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
    window.innerWidth >= 768
      ? 'full'
      : 'plain',
  );

  const progress = useRef(0);
  const stageRef = useRef<HTMLElement>(null);
  const blackRef = useRef<HTMLDivElement>(null);
  const glRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const cardInnerRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);

  // The sheet's texture: a canvas the print facsimile is drawn into once the
  // hero DOM is measurable (and again when fonts land or the window resizes).
  const [printVersion, setPrintVersion] = useState(0);
  const printCanvas = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 16;
    c.height = 16;
    const ctx = c.getContext('2d');
    if (ctx) {
      ctx.fillStyle = PAPER_STOCK;
      ctx.fillRect(0, 0, 16, 16);
    }
    return c;
  }, []);

  useEffect(() => {
    if (mode !== 'full') return;
    const redraw = () => {
      if (cardInnerRef.current && drawHeroPrint(printCanvas, cardInnerRef.current)) {
        setPrintVersion((v) => v + 1);
      }
    };
    const raf = requestAnimationFrame(redraw);
    document.fonts?.ready.then(redraw);
    // The hero's entrance animations settle within ~1.2s; measure once more
    // after they finish so nothing is captured mid-flight.
    const late = window.setTimeout(redraw, 1400);
    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(redraw, 250);
    };
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(late);
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
    };
  }, [mode, printCanvas]);

  useEffect(() => {
    if (mode !== 'full') return;

    // The nav lives outside the stage, so resolve it to an element — selector
    // strings inside this context are scoped to the stage and would miss it.
    const nav = document.getElementById('site-nav');

    const ctx = gsap.context(() => {
      if (nav) gsap.set(nav, { autoAlpha: 0 });

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: '+=260%',
          scrub: true,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            progress.current = self.progress;
          },
        },
      });

      // Positions are absolute fractions of the 1-unit timeline, so they read
      // exactly like the storyboard above. No tilt on the card: the print is
      // measured from this exact layout, and alignment sells the handoff.
      tl.to(hintRef.current, { autoAlpha: 0, duration: 0.06 }, 0.02)
        .fromTo(
          cardRef.current,
          { autoAlpha: 0, scale: 0.82 },
          { autoAlpha: 1, scale: 0.82, duration: 0.1 },
          0.58,
        )
        .to(glRef.current, { autoAlpha: 0, duration: 0.1 }, 0.62)
        .to(cardRef.current, { scale: 1, duration: 0.23, ease: 'power1.inOut' }, 0.74)
        .to(blackRef.current, { autoAlpha: 0, duration: 0.2 }, 0.78)
        .to(
          cardInnerRef.current,
          { borderRadius: 0, borderColor: 'rgba(255,255,255,0)', duration: 0.11 },
          0.86,
        )
        // dissolve the card's own floor so the hero ends up sitting on the
        // same fixed network backdrop as every section below — no seam
        .to(
          cardInnerRef.current,
          {
            backgroundColor: 'rgba(4,6,13,0)',
            boxShadow: '0 60px 140px -40px rgba(0,0,0,0)',
            duration: 0.12,
          },
          0.87,
        );
      if (nav) tl.to(nav, { autoAlpha: 1, duration: 0.06 }, 0.94);
    }, stageRef);

    // Dev-only escape hatch: lets tooling drive GSAP's ticker manually in
    // environments where requestAnimationFrame is suspended (hidden tabs).
    if (import.meta.env.DEV) {
      (window as unknown as Record<string, unknown>).__introDebug = {
        gsap,
        ScrollTrigger,
        printCanvas,
        cardInner: cardInnerRef.current,
      };
    }

    return () => {
      ctx.revert();
      const navEl = document.getElementById('site-nav');
      if (navEl) gsap.set(navEl, { clearProps: 'all' });
    };
  }, [mode]);

  if (mode === 'plain') return <>{children}</>;

  return (
    <section
      ref={stageRef}
      className="relative h-screen overflow-hidden"
      aria-label="Intro animation — scroll to unfold"
    >
      {/* Black floor; lifts at the end to reveal the network backdrop */}
      <div ref={blackRef} className="absolute inset-0 z-0 bg-[#02040a]" />

      {/* The paper itself */}
      <div ref={glRef} className="pointer-events-none absolute inset-0 z-10">
        <Suspense fallback={null}>
          <CrumpleCanvas
            progressRef={progress}
            printCanvas={printCanvas}
            printVersion={printVersion}
          />
        </Suspense>
      </div>

      {/* The hero, revealed in place over its own print */}
      <div
        ref={cardRef}
        className="absolute inset-0 z-20 origin-center will-change-transform"
        style={{ opacity: 0, visibility: 'hidden' }}
      >
        <div
          ref={cardInnerRef}
          className="relative h-full overflow-hidden border border-white/10 bg-ink-950"
          style={{
            borderRadius: 18,
            boxShadow: '0 60px 140px -40px rgba(0,0,0,0.85)',
          }}
        >
          {children}
        </div>
      </div>

      {/* Scroll invitation */}
      <div
        ref={hintRef}
        className="absolute bottom-10 left-1/2 z-30 -translate-x-1/2 text-center"
      >
        <p className="animate-pulse font-mono text-[11px] uppercase tracking-[0.34em] text-slate-500">
          scroll to unfold
        </p>
        <span
          className="mx-auto mt-3 block h-8 w-px bg-gradient-to-b from-cyan-300/60 to-transparent"
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
