import { lazy, Suspense, useEffect, useState } from 'react';

const NetworkCanvas = lazy(() => import('./NetworkCanvas'));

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
 * Full-viewport animated backdrop, fixed behind all content:
 *  - CSS gradient mesh (three drifting glow blobs, transform-only → GPU)
 *  - soft panning grid
 *  - lazy-loaded Three.js knowledge-graph network
 *  - vignette to keep edges dark and content readable
 *
 * The Three.js layer mounts only after first paint and is skipped entirely
 * when the user prefers reduced motion.
 */
export default function BackgroundFX() {
  const reduced = usePrefersReducedMotion();
  const [mountCanvas, setMountCanvas] = useState(false);

  useEffect(() => {
    if (reduced) return;
    // Defer the WebGL scene until the browser is idle so it never competes
    // with the critical render path (keeps LCP fast).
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
      {/* Gradient mesh */}
      <div className={reduced ? 'animation-paused absolute inset-0' : 'absolute inset-0'}>
        <div className="absolute -left-[15%] -top-[20%] h-[55vmax] w-[55vmax] animate-mesh-a rounded-full bg-blue-600/[0.13] blur-[110px]" />
        <div className="absolute -right-[18%] top-[5%] h-[48vmax] w-[48vmax] animate-mesh-b rounded-full bg-cyan-400/[0.09] blur-[120px]" />
        <div className="absolute bottom-[-25%] left-[20%] h-[50vmax] w-[50vmax] animate-mesh-c rounded-full bg-indigo-500/[0.1] blur-[130px]" />
      </div>

      {/* Soft animated grid */}
      <div
        className={`absolute inset-0 ${reduced ? '' : 'animate-grid-pan'}`}
        style={{
          backgroundImage:
            'linear-gradient(rgba(148,163,184,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.05) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 90% 70% at 50% 30%, black 30%, transparent 75%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 90% 70% at 50% 30%, black 30%, transparent 75%)',
        }}
      />

      {/* Three.js knowledge graph */}
      {mountCanvas && !reduced && (
        <Suspense fallback={null}>
          <div className="absolute inset-0 opacity-80">
            <NetworkCanvas />
          </div>
        </Suspense>
      )}

      {/* Vignette / depth */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_90%_at_50%_-10%,transparent_40%,rgba(4,6,13,0.85)_100%)]" />
    </div>
  );
}
