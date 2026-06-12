import { motion } from 'framer-motion';
import { TESTIMONIALS } from '../lib/data';
import { Icon } from './Icon';
import { SectionHeading } from './Section';

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-page px-5 sm:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title={
            <>
              Trusted by people who <span className="text-gradient">live in spec sheets</span>
            </>
          }
          lead="Procurement, architecture, administration, managed services — anywhere documentation is on the critical path."
        />

        <ul className="grid gap-5 md:grid-cols-2">
          {TESTIMONIALS.map((t, i) => (
            <motion.li
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.1, ease: 'easeOut' }}
              className="glass flex flex-col p-6 transition-colors duration-300 hover:border-cyan-300/20 sm:p-8"
            >
              <div className="flex gap-1 text-amber-300" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Icon key={s} name="star" className="h-4 w-4 fill-current" strokeWidth={0} />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-pretty text-[15px] leading-relaxed text-slate-300">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500/30 to-cyan-400/25 text-sm font-bold text-cyan-200 ring-1 ring-white/10">
                  {t.initials}
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-100">{t.name}</p>
                  <p className="text-xs text-slate-500">
                    {t.role} · {t.company}
                  </p>
                </div>
              </figcaption>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
