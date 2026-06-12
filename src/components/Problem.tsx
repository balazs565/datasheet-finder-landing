import { motion } from 'framer-motion';
import { PROBLEMS } from '../lib/data';
import { Icon } from './Icon';
import { SectionHeading } from './Section';

export default function Problem() {
  return (
    <section id="problem" className="relative overflow-hidden py-20 sm:py-28">
      {/* Subtle red-shifted glow to signal friction */}
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-72 w-[640px] -translate-x-1/2 rounded-full bg-rose-500/[0.05] blur-3xl" aria-hidden="true" />

      <div className="mx-auto max-w-page px-5 sm:px-8">
        <SectionHeading
          eyebrow="The Problem"
          title="Finding technical documentation shouldn’t be this hard"
          lead="Every IT professional knows the ritual: a quote lands on your desk, and the next twenty minutes vanish into portals, PDFs and search results."
        />

        <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {PROBLEMS.map((p, i) => (
            <motion.li
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.08, ease: 'easeOut' }}
              className="glass flex gap-4 p-5 transition-colors duration-300 hover:border-rose-300/20 sm:p-6"
            >
              <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-rose-300/15 bg-rose-500/[0.08] text-rose-300/90">
                <Icon name={p.icon} className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-[15px] font-bold text-slate-100">{p.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{p.desc}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
