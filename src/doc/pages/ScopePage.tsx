import { SCOPE_ROWS } from '../../lib/data';
import { DocHeading } from '../Sheet';

export default function ScopePage() {
  return (
    <div>
      <DocHeading
        no="§ 1"
        title="Scope of Coverage"
        lead="This document applies to official technical documentation for enterprise IT hardware. Representative product lines per domain are listed below; coverage is not limited to the examples shown."
      />

      <div role="table" aria-label="Coverage by hardware domain">
        <div role="row" className="hidden gap-4 pb-2 sm:grid sm:grid-cols-[3.5rem_minmax(15rem,1.1fr)_1.6fr]">
          <span role="columnheader" className="doc-label">Ref</span>
          <span role="columnheader" className="doc-label">Domain</span>
          <span role="columnheader" className="doc-label">Representative product lines</span>
        </div>

        {SCOPE_ROWS.map((row) => (
          <div
            key={row.no}
            role="row"
            className="doc-row grid gap-x-4 gap-y-1 py-3 sm:grid-cols-[3.5rem_minmax(15rem,1.1fr)_1.6fr] sm:py-3.5"
          >
            <span role="cell" className="doc-section-no">{row.no}</span>
            <span role="cell" className="text-[14px] font-semibold text-print-ink">
              {row.domain}
            </span>
            <span role="cell" className="font-mono text-[12px] leading-relaxed text-print-muted">
              {row.lines}
            </span>
          </div>
        ))}
      </div>

      <p className="doc-row mt-1 pt-3 font-mono text-[11px] leading-relaxed text-print-faint">
        NOTE 1 — Searches accept product names, model numbers, SKUs, part numbers and manufacturer
        names. Official manufacturer domains are prioritized in all cases.
      </p>
    </div>
  );
}
