import { motion } from 'framer-motion';
import { COVERAGE_INDEX } from '../lib/data';
import { Icon } from '../components/Icon';

const ICONS = ['server', 'storage', 'network', 'printer', 'workstation', 'desktop', 'laptop', 'ups'];

/**
 * Vendor-neutral coverage manifest: a terse two-column index instead of a
 * grid of brand-dropping cards.
 */
export default function Coverage() {
  return (
    <section id="coverage" className="relative mt-28 scroll-mt-24 sm:mt-36">
      <div className="mx-auto max-w-page px-5 sm:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="con-index"
        >
          03 / coverage manifest
        </motion.h2>

        <div className="mt-10 grid grid-cols-12 gap-x-8 gap-y-10">
          <div className="col-span-12 lg:col-span-4">
            <motion.h3
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl"
            >
              From the rack to the print room.
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 leading-relaxed text-slate-400"
            >
              If a vendor publishes a datasheet for it, Datasheet Finder will surface it — official
              manufacturer domains first, resellers and mirrors last.
            </motion.p>
          </div>

          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <ul className="grid grid-cols-1 border-t border-white/[0.08] sm:grid-cols-2">
              {COVERAGE_INDEX.map((c, i) => (
                <motion.li
                  key={c.no}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex items-center gap-4 border-b border-white/[0.08] px-1 py-4 sm:odd:pr-8"
                >
                  <span className="font-mono text-[11px] tabular-nums text-slate-600">{c.no}</span>
                  <Icon
                    name={ICONS[i]}
                    className="h-5 w-5 text-slate-500 transition-colors group-hover:text-cyan-300"
                    strokeWidth={1.6}
                  />
                  <span className="min-w-0">
                    <span className="block font-display text-[15px] font-semibold text-slate-100">
                      {c.name}
                    </span>
                    <span className="block text-[12px] text-slate-500">{c.desc}</span>
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
