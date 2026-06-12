import { motion } from 'framer-motion';
import { FEATURES } from '../lib/data';
import { Icon } from './Icon';
import { SectionHeading } from './Section';

export default function Solution() {
  return (
    <section id="solution" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-page px-5 sm:px-8">
        <SectionHeading
          eyebrow="The Solution"
          title={
            <>
              Built for <span className="text-gradient">IT professionals</span>
            </>
          }
          lead="One lightweight extension that understands enterprise hardware, prioritizes official sources, and lives exactly where you work — the browser."
        />

        <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.li
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.08, ease: 'easeOut' }}
              className="group glass relative overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/30 hover:shadow-glow sm:p-7"
            >
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                aria-hidden="true"
              />
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-400/15 text-cyan-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                <Icon name={f.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-slate-50">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{f.desc}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
