import { useRef, type ReactNode } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
import { useDoc } from './DocContext';
import { Sheet } from './Sheet';

/**
 * One "page" of the living document.
 *
 * Flip mode (desktop, motion allowed): every page is a full-viewport sticky
 * layer. As you scroll, the next sheet slides up over the current one while
 * the current sheet tilts back, lifts and dims — a slow, deliberate page-turn
 * through a stack of paper. Scrolling stays completely native.
 *
 * Flow mode (mobile / prefers-reduced-motion): plain stacked sections, no
 * transforms — the document simply reads top to bottom.
 */
export default function PageShell({
  index,
  id,
  title,
  children,
}: {
  index: number;
  id: string;
  title: string;
  children: ReactNode;
}) {
  const { progress, flip, total } = useDoc();
  const sectionRef = useRef<HTMLElement>(null);

  // 0 → page fully visible · 1 → next page has fully covered it.
  const covered = useTransform(progress, (v) =>
    Math.min(1, Math.max(0, v * (total - 1) - index)),
  );
  const rotateX = useTransform(covered, [0, 1], [0, 9]);
  const y = useTransform(covered, [0, 1], ['0vh', '-7vh']);
  const scale = useTransform(covered, [0, 1], [1, 0.96]);
  const shade = useTransform(covered, [0, 1], [0, 0.5]);

  // Gentle physical tilt while the pointer moves over the active sheet.
  const tiltX = useSpring(0, { stiffness: 60, damping: 18 });
  const tiltY = useSpring(0, { stiffness: 60, damping: 18 });

  const onPointerMove = (e: React.PointerEvent) => {
    if (!flip || !sectionRef.current) return;
    const r = sectionRef.current.getBoundingClientRect();
    tiltY.set(((e.clientX - r.left) / r.width - 0.5) * 2.4);
    tiltX.set(((e.clientY - r.top) / r.height - 0.5) * -1.8);
  };
  const onPointerLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  if (!flip) {
    return (
      <section id={id} className="relative px-3 py-8 sm:px-6 sm:py-12" aria-label={title}>
        <div className="mx-auto max-w-[1020px]">
          <Sheet no={index + 1} total={total} title={title}>
            {children}
          </Sheet>
        </div>
      </section>
    );
  }

  return (
    <section
      id={id}
      ref={sectionRef}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="sticky top-0 h-screen"
      style={{ zIndex: index + 1 }}
      aria-label={title}
    >
      <motion.div
        style={{ rotateX, y, scale, transformPerspective: 1600, transformOrigin: '50% 12%' }}
        className="flex h-full items-center justify-center px-6 pb-7 pt-[4.25rem] will-change-transform"
      >
        <motion.div
          style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 1600 }}
          className="relative flex max-h-full w-full max-w-[1020px]"
        >
          <Sheet no={index + 1} total={total} title={title}>
            {children}
          </Sheet>
          {/* Dimming as the sheet is flipped away */}
          <motion.div
            style={{ opacity: shade, borderRadius: 3 }}
            className="pointer-events-none absolute inset-0 z-10 bg-blueprint-950"
            aria-hidden="true"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
