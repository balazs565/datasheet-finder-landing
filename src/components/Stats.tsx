import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { STATS } from '../lib/data';

function CountUp({ value, prefix = '', suffix = '' }: { value: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(reduced ? value : 0);

  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, reduced]);

  return (
    <span ref={ref}>
      {prefix}
      {display.toLocaleString('en-US')}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section id="stats" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-page px-5 sm:px-8">
        <div className="glass-strong relative overflow-hidden px-6 py-12 sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-blue-500/15 blur-3xl" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" aria-hidden="true" />

          <dl className="relative grid gap-10 text-center sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: 'easeOut' }}
              >
                <dd className="text-gradient order-first text-4xl font-extrabold tracking-tight sm:text-5xl">
                  <CountUp value={s.value} prefix={'prefix' in s ? s.prefix : ''} suffix={s.suffix} />
                </dd>
                <dt className="mt-3 text-sm font-semibold text-slate-200">{s.label}</dt>
                <p className="mt-1 text-xs text-slate-500">{s.sub}</p>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
