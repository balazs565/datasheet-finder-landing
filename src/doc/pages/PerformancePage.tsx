import { PERFORMANCE_ROWS } from '../../lib/data';
import { DocHeading } from '../Sheet';

export default function PerformancePage() {
  return (
    <div>
      <DocHeading
        no="§ 5"
        title="Performance Characteristics"
        lead="Typical values measured in everyday procurement and administration workflows. (T_A = any working hour, browser = Chrome, network = office-grade.)"
      />

      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-left">
          <thead>
            <tr className="border-b-2 border-print-ink">
              <th scope="col" className="doc-label py-2 pr-4 font-medium">Parameter</th>
              <th scope="col" className="doc-label py-2 pr-4 font-medium">Conditions</th>
              <th scope="col" className="doc-label py-2 pr-3 text-right font-medium">Min</th>
              <th scope="col" className="doc-label py-2 pr-3 text-right font-medium">Typ</th>
              <th scope="col" className="doc-label py-2 pr-3 text-right font-medium">Max</th>
              <th scope="col" className="doc-label py-2 text-right font-medium">Unit</th>
            </tr>
          </thead>
          <tbody>
            {PERFORMANCE_ROWS.map((r) => (
              <tr key={r.param} className="border-t border-print-hairline">
                <th scope="row" className="py-3 pr-4 text-[13.5px] font-semibold text-print-ink">
                  {r.param}
                </th>
                <td className="py-3 pr-4 font-mono text-[11.5px] text-print-faint">{r.cond}</td>
                <td className="py-3 pr-3 text-right font-mono text-[12.5px] text-print-muted">{r.min}</td>
                <td className="py-3 pr-3 text-right font-mono text-[13px] font-semibold text-print-blue">
                  {r.typ}
                </td>
                <td className="py-3 pr-3 text-right font-mono text-[12.5px] text-print-muted">{r.max}</td>
                <td className="py-3 text-right font-mono text-[12.5px] text-print-muted">{r.unit}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="doc-row mt-2 pt-3 font-mono text-[11px] leading-relaxed text-print-faint">
        NOTE 3 — “Typ” values are representative, not guaranteed; retrieval time depends on search
        provider response. Cost values are absolute: the extension is free, with no account and no
        usage limits.
      </p>
    </div>
  );
}
