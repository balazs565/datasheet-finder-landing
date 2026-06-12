import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

/** Scroll-reveal wrapper used by every section. */
export function Reveal({
  children,
  delay = 0,
  className,
  y = 28,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.21, 0.6, 0.35, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  id,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: string;
  id?: string;
}) {
  return (
    <Reveal className="mx-auto mb-14 max-w-3xl text-center sm:mb-16">
      <span className="eyebrow" id={id}>
        {eyebrow}
      </span>
      <h2 className="mt-5 text-balance text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
        {title}
      </h2>
      {lead && <p className="mt-5 text-pretty text-lg leading-relaxed text-slate-400">{lead}</p>}
    </Reveal>
  );
}
