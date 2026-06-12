import { motion } from 'framer-motion';
import { DocHeading } from '../Sheet';

/** FIG. 2 — a quote line with the product name highlighted. */
function FigHighlight() {
  return (
    <div className="font-mono text-[11px] leading-[1.8] text-print-muted">
      <p>Qty 4 — rack servers, Q3 refresh:</p>
      <p>
        <motion.span
          initial={{ backgroundSize: '0% 100%' }}
          whileInView={{ backgroundSize: '100% 100%' }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.9, delay: 0.4, ease: 'easeInOut' }}
          className="px-0.5 font-semibold text-print-ink [background:linear-gradient(rgba(29,108,184,0.22),rgba(29,108,184,0.22))_no-repeat]"
        >
          Dell PowerEdge R760
        </motion.span>
        , 2× Xeon Gold
      </p>
      <p>incl. iDRAC9, 3Y ProSupport</p>
    </div>
  );
}

/** FIG. 3 — the context-menu entry. */
function FigMenu() {
  return (
    <div className="border border-print-line bg-[#fbfaf6] font-mono text-[11px]" style={{ borderRadius: 2 }}>
      <p className="px-3 py-1.5 text-print-faint">Copy</p>
      <motion.p
        initial={{ backgroundColor: 'rgba(29,108,184,0)' }}
        whileInView={{ backgroundColor: 'rgba(29,108,184,0.1)' }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.4, delay: 0.8 }}
        className="border-y border-print-hairline px-3 py-1.5 font-semibold text-print-blue"
      >
        ▸ Find datasheet for “Dell PowerEdge R760”
      </motion.p>
      <p className="px-3 py-1.5 text-print-faint">Search the web…</p>
    </div>
  );
}

/** FIG. 4 — the retrieved official document. */
function FigResult() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay: 1.1 }}
      className="border border-print-blue/50 bg-print-blue/[0.05] px-3 py-2.5 font-mono text-[11px]"
      style={{ borderRadius: 2 }}
    >
      <p className="font-semibold text-print-ink">PowerEdge R760 Spec Sheet</p>
      <p className="mt-0.5 text-print-blue">✓ dell.com — official source · PDF 1.2 MB</p>
    </motion.div>
  );
}

const STEPS = [
  {
    no: '4.1',
    fig: 'FIG. 2',
    title: 'Highlight a product',
    desc: 'Select any product name, SKU or model number on any web page, email or quote.',
    Visual: FigHighlight,
  },
  {
    no: '4.2',
    fig: 'FIG. 3',
    title: 'Launch Datasheet Finder',
    desc: 'Right-click and search, or press Ctrl+Shift+F. The extension does the rest.',
    Visual: FigMenu,
  },
  {
    no: '4.3',
    fig: 'FIG. 4',
    title: 'Receive official documentation',
    desc: 'Datasheets, manuals and spec sheets from official sources — ranked and ready to open.',
    Visual: FigResult,
  },
];

export default function OperationPage() {
  return (
    <div>
      <DocHeading
        no="§ 4"
        title="Operating Procedure"
        lead="Standard retrieval sequence. No new tab, no portal login, no query crafting — the entire procedure executes where you already work."
      />

      <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
        {STEPS.map((s) => (
          <div key={s.no} className="doc-row pt-4 lg:border-t-0 lg:pt-0">
            <p className="doc-section-no">{s.no}</p>
            <h3 className="mt-1 text-[15px] font-bold text-print-ink">{s.title}</h3>
            <p className="mt-1.5 min-h-0 text-[13px] leading-relaxed text-print-muted lg:min-h-[4.5rem]">
              {s.desc}
            </p>
            <div className="mt-3 border border-print-hairline p-3" style={{ borderRadius: 2 }}>
              <p className="doc-label mb-2">{s.fig}</p>
              <s.Visual />
            </div>
          </div>
        ))}
      </div>

      {/* Dimension-line annotation under the whole procedure */}
      <div className="mt-7 hidden items-center gap-3 lg:flex" aria-hidden="true">
        <span className="h-2 w-px bg-print-faint/70" />
        <span className="h-px flex-1 bg-print-faint/50" />
        <span className="doc-label whitespace-nowrap">Total elapsed time ≈ 3 s</span>
        <span className="h-px flex-1 bg-print-faint/50" />
        <span className="h-2 w-px bg-print-faint/70" />
      </div>
    </div>
  );
}
