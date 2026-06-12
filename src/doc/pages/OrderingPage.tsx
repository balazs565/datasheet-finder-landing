import { ORDERING_ROWS, REVISION_HISTORY, STORE_URL } from '../../lib/data';
import { DocHeading, Stamp } from '../Sheet';

export default function OrderingPage() {
  return (
    <div className="relative">
      <Stamp lines={['Approved for', 'immediate use']} className="absolute right-0 top-2 hidden lg:block" />

      <DocHeading
        no="§ 8"
        title="Ordering Information"
        lead="Stop searching. Start finding."
      />

      <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <dl>
            {ORDERING_ROWS.map((r) => (
              <div key={r.label} className="doc-row grid grid-cols-[8.5rem_1fr] gap-4 py-2.5 sm:grid-cols-[11rem_1fr]">
                <dt className="doc-label self-baseline pt-0.5">{r.label}</dt>
                <dd className="font-mono text-[12.5px] font-medium text-print-ink">{r.value}</dd>
              </div>
            ))}
          </dl>

          <a
            href={STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ink mt-6 w-full sm:w-auto"
          >
            Install Datasheet Finder — Chrome Web Store
          </a>
          <p className="mt-2.5 font-mono text-[10.5px] uppercase tracking-[0.13em] text-print-faint">
            Free forever · no account · installs in under 10 seconds
          </p>
        </div>

        <div>
          <p className="doc-label doc-rule pt-3">Revision history</p>
          <table className="mt-2 w-full border-collapse text-left">
            <tbody>
              {REVISION_HISTORY.map((r) => (
                <tr key={r.rev} className="border-t border-print-hairline align-baseline">
                  <td className="py-2 pr-3 font-mono text-[12px] font-semibold text-print-blue">{r.rev}</td>
                  <td className="py-2 pr-3 font-mono text-[11px] text-print-faint">{r.date}</td>
                  <td className="py-2 text-[12.5px] text-print-muted">{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="doc-label doc-rule mt-7 pt-3">Document links</p>
          <ul className="mt-2 space-y-1.5 font-mono text-[12px]">
            {[
              { label: 'Chrome Web Store listing', href: STORE_URL, external: true },
              { label: 'Contact / support', href: 'mailto:tauriwownak@gmail.com', external: false },
              { label: 'Privacy policy', href: '#privacy', external: false },
              { label: 'Classic edition of this page', href: '/classic.html', external: false },
            ].map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="text-print-blue underline decoration-print-blue/40 underline-offset-2 transition-colors hover:decoration-print-blue"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-10 text-center font-mono text-[10.5px] uppercase tracking-[0.3em] text-print-faint">
        — End of document · © {new Date().getFullYear()} Datasheet Finder —
      </p>
    </div>
  );
}
