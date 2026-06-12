import { TESTIMONIALS } from '../../lib/data';
import { DocHeading } from '../Sheet';

const REPORT_NOS = ['6.1', '6.2', '6.3', '6.4'];

export default function FieldNotesPage() {
  return (
    <div>
      <DocHeading
        no="§ 6"
        title="Field Application Reports"
        lead="Condensed reports from practitioners for whom documentation sits on the critical path: procurement, architecture, administration and managed services."
      />

      <div className="grid gap-x-10 md:grid-cols-2">
        {TESTIMONIALS.map((t, i) => (
          <article key={t.name} className="doc-row py-5">
            <p className="doc-label">
              Report {REPORT_NOS[i]} — {t.role}
            </p>
            <blockquote className="mt-2.5 border-l-2 border-print-line pl-4 text-[13.5px] italic leading-relaxed text-print-muted">
              “{t.quote}”
            </blockquote>
            <footer className="mt-3 flex items-baseline gap-2 font-mono text-[11px]">
              <span className="font-semibold text-print-ink">{t.name}</span>
              <span className="text-print-faint">— {t.company}</span>
            </footer>
          </article>
        ))}
      </div>
    </div>
  );
}
