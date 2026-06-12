import { FAILURE_MODES } from '../../lib/data';
import { DocHeading } from '../Sheet';

export default function ProblemPage() {
  return (
    <div>
      <DocHeading
        no="§ 2"
        title="Problem Statement"
        lead="Locating one authoritative document for a piece of enterprise hardware routinely fails in the following modes. Each occurrence costs an estimated 10–20 minutes of engineering or procurement time."
      />

      <div role="table" aria-label="Documented failure modes of manual documentation search">
        <div role="row" className="hidden gap-4 pb-2 sm:grid sm:grid-cols-[4rem_minmax(13rem,0.9fr)_1.6fr]">
          <span role="columnheader" className="doc-label">Ref</span>
          <span role="columnheader" className="doc-label">Failure mode</span>
          <span role="columnheader" className="doc-label">Operational effect</span>
        </div>

        {FAILURE_MODES.map((fm) => (
          <div
            key={fm.ref}
            role="row"
            className="doc-row grid gap-x-4 gap-y-0.5 py-3 sm:grid-cols-[4rem_minmax(13rem,0.9fr)_1.6fr]"
          >
            <span role="cell" className="font-mono text-[12px] font-semibold text-print-red">
              {fm.ref}
            </span>
            <span role="cell" className="text-[14px] font-semibold text-print-ink">
              {fm.mode}
            </span>
            <span role="cell" className="text-[13px] leading-relaxed text-print-muted">
              {fm.effect}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-start gap-3 border border-print-red/40 bg-print-red/[0.04] px-4 py-3" style={{ borderRadius: 2 }}>
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-print-red">
          Caution
        </span>
        <p className="font-mono text-[11.5px] leading-relaxed text-print-muted">
          Cumulative exposure: at 5–10 lookups per week, failure modes FM-01 through FM-06 consume
          1–3 working hours per engineer, per week.
        </p>
      </div>
    </div>
  );
}
