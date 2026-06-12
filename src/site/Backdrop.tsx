import { lazy, Suspense, useEffect, useState } from 'react';

const NetworkCanvas = lazy(() => import('../components/NetworkCanvas'));

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

/**
 * Fixed full-viewport backdrop for the console edition: drifting blue/cyan
 * glows (no purple anywhere), a fine drafting grid, and the lazy-mounted
 * Three.js knowledge-graph — the fluid animation carried over from the
 * original design.
 */
export default function Backdrop() {
  const reduced = usePrefersReducedMotion();
  const [mountCanvas, setMountCanvas] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const hasIdle = 'requestIdleCallback' in window;
    const id = hasIdle
      ? window.requestIdleCallback(() => setMountCanvas(true), { timeout: 2500 })
      : window.setTimeout(() => setMountCanvas(true), 800);
    return () => {
      if (hasIdle) window.cancelIdleCallback(id);
      else window.clearTimeout(id);
    };
  }, [reduced]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Drifting glows — blue + cyan + teal only */}
      <div className={reduced ? 'animation-paused absolute inset-0' : 'absolute inset-0'}>
        <div className="absolute -left-[18%] -top-[22%] h-[52vmax] w-[52vmax] animate-mesh-a rounded-full bg-blue-600/[0.12] blur-[110px]" />
        <div className="absolute -right-[20%] top-[8%] h-[46vmax] w-[46vmax] animate-mesh-b rounded-full bg-cyan-400/[0.08] blur-[120px]" />
        <div className="absolute bottom-[-28%] left-[12%] h-[48vmax] w-[48vmax] animate-mesh-c rounded-full bg-teal-500/[0.07] blur-[130px]" />
      </div>

      {/* Fine drafting grid, anchored top-left rather than radially centered */}
      <div
        className={`absolute inset-0 ${reduced ? '' : 'animate-grid-pan'}`}
        style={{
          backgroundImage:
            'linear-gradient(rgba(148,163,184,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.05) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'linear-gradient(135deg, black 20%, transparent 80%)',
          WebkitMaskImage: 'linear-gradient(135deg, black 20%, transparent 80%)',
        }}
      />

      {/* Three.js knowledge graph */}
      {mountCanvas && !reduced && (
        <Suspense fallback={null}>
          <div className="absolute inset-0 opacity-70">
            <NetworkCanvas />
          </div>
        </Suspense>
      )}

      {/* Edge darkening, biased to the right so content side stays readable */}
      <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(4,6,13,0.55)_0%,transparent_35%,transparent_65%,rgba(4,6,13,0.8)_100%)]" />
    </div>
  );
}
