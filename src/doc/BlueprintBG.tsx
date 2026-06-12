import { lazy, Suspense, useEffect, useState } from 'react';
import { usePrefersReducedMotion } from './DocContext';

const WireframeRig = lazy(() => import('./WireframeRig'));

/**
 * Dark drafting-table environment behind the paper sheets: blueprint grid,
 * edge ruler ticks, corner registration marks, and a lazy-loaded wireframe
 * 3D rig of enterprise hardware. Deliberately quiet — no gradient blobs.
 */
export default function BlueprintBG() {
  const reduced = usePrefersReducedMotion();
  const [mountRig, setMountRig] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const hasIdle = 'requestIdleCallback' in window;
    const id = hasIdle
      ? window.requestIdleCallback(() => setMountRig(true), { timeout: 2500 })
      : window.setTimeout(() => setMountRig(true), 800);
    return () => {
      if (hasIdle) window.cancelIdleCallback(id);
      else window.clearTimeout(id);
    };
  }, [reduced]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-blueprint-950" aria-hidden="true">
      {/* Fine + coarse blueprint grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(96,165,250,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,0.05) 1px, transparent 1px), linear-gradient(rgba(96,165,250,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,0.08) 1px, transparent 1px)',
          backgroundSize: '24px 24px, 24px 24px, 120px 120px, 120px 120px',
        }}
      />

      {/* Ruler ticks along the left and top edges */}
      <div
        className="absolute inset-y-0 left-0 w-3 opacity-60"
        style={{
          backgroundImage: 'repeating-linear-gradient(to bottom, rgba(148,163,184,0.35) 0 1px, transparent 1px 24px)',
        }}
      />
      <div
        className="absolute inset-x-0 top-0 h-3 opacity-60"
        style={{
          backgroundImage: 'repeating-linear-gradient(to right, rgba(148,163,184,0.35) 0 1px, transparent 1px 24px)',
        }}
      />

      {/* Corner registration marks */}
      {[
        'left-6 top-16',
        'right-6 top-16',
        'left-6 bottom-6',
        'right-6 bottom-6',
      ].map((pos) => (
        <span key={pos} className={`absolute ${pos} h-4 w-4 opacity-50`}>
          <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-slate-500" />
          <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-slate-500" />
        </span>
      ))}

      {/* Wireframe hardware rig */}
      {mountRig && !reduced && (
        <Suspense fallback={null}>
          <div className="absolute inset-0 opacity-70">
            <WireframeRig />
          </div>
        </Suspense>
      )}

      {/* Vignette to keep the desk dark at the edges */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_85%_at_50%_40%,transparent_45%,rgba(6,9,14,0.9)_100%)]" />
    </div>
  );
}
