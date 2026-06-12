import { motion } from 'framer-motion';
import { CATEGORIES } from '../lib/data';
import { Icon } from './Icon';
import { SectionHeading } from './Section';

export default function Categories() {
  return (
    <section id="categories" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-page px-5 sm:px-8">
        <SectionHeading
          eyebrow="Coverage"
          title={
            <>
              Every category of <span className="text-gradient">enterprise hardware</span>
            </>
          }
          lead="From datacenter racks to the print room — if a vendor publishes a datasheet for it, Datasheet Finder will surface it."
        />

        <ul className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {CATEGORIES.map((c, i) => (
            <motion.li
              key={c.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: (i % 4) * 0.07, ease: 'easeOut' }}
              className="group glass relative overflow-hidden p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/25 sm:p-6"
            >
              <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-cyan-400/0 blur-2xl transition-all duration-500 group-hover:bg-cyan-400/15" aria-hidden="true" />
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-gradient-to-br from-blue-500/15 to-cyan-400/10 text-sky-300 transition-colors duration-300 group-hover:text-cyan-300">
                <Icon name={c.icon} className="h-[22px] w-[22px]" />
              </span>
              <h3 className="mt-4 text-base font-bold text-slate-100">{c.name}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">{c.desc}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
