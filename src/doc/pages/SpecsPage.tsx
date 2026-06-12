import { SPEC_ROWS } from '../../lib/data';
import { DocHeading } from '../Sheet';

export default function SpecsPage() {
  return (
    <div>
      <DocHeading
        no="§ 3"
        title="Functional Specifications"
        lead="Datasheet Finder is built for IT professionals: it understands enterprise hardware naming, prioritizes official sources, and operates entirely inside the browser."
      />

      <div role="table" aria-label="Functional specifications">
        <div role="row" className="hidden gap-4 pb-2 sm:grid sm:grid-cols-[3.5rem_minmax(11rem,0.65fr)_1.6fr]">
          <span role="columnheader" className="doc-label">Ref</span>
          <span role="columnheader" className="doc-label">Parameter</span>
          <span role="columnheader" className="doc-label">Specification</span>
        </div>

        {SPEC_ROWS.map((row) => (
          <div
            key={row.no}
            role="row"
            className="doc-row grid gap-x-4 gap-y-0.5 py-3 sm:grid-cols-[3.5rem_minmax(11rem,0.65fr)_1.6fr] sm:py-3.5"
          >
            <span role="cell" className="doc-section-no">{row.no}</span>
            <span role="cell" className="text-[14px] font-semibold text-print-ink">
              {row.param}
            </span>
            <span role="cell" className="text-[13px] leading-relaxed text-print-muted">
              {row.spec}
            </span>
          </div>
        ))}
      </div>

      <p className="doc-row mt-1 pt-3 font-mono text-[11px] leading-relaxed text-print-faint">
        NOTE 2 — All processing is user-initiated. The extension requests no broad host permissions
        and performs no background page reads (Manifest V3, activeTab model).
      </p>
    </div>
  );
}
