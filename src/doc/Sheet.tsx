import type { ReactNode } from 'react';
import { DOC_META } from '../lib/data';

/**
 * One physical sheet of the datasheet: engineering title block on top,
 * document footer strip below, print grain over everything.
 */
export function Sheet({
  no,
  total,
  title,
  children,
}: {
  no: number;
  total: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="paper-sheet paper-stack flex max-h-full w-full flex-col">
      {/* Title block — like the corner block of an engineering drawing */}
      <header className="grid shrink-0 grid-cols-[auto_1fr_auto] items-stretch divide-x divide-print-line border-b border-print-line md:grid-cols-[auto_1fr_auto_auto_auto]">
        <div className="flex items-center gap-2.5 px-4 py-2.5">
          <span className="flex h-6 w-6 items-center justify-center border border-print-ink font-mono text-[10px] font-bold text-print-ink" aria-hidden="true">
            DF
          </span>
          <span className="hidden font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-print-ink sm:inline">
            Datasheet Finder
          </span>
        </div>
        <div className="flex items-center px-4 py-2.5">
          <span className="doc-label truncate">{title}</span>
        </div>
        <div className="hidden items-center px-4 py-2.5 md:flex">
          <span className="doc-label">
            Doc No. <span className="text-print-muted">{DOC_META.docNo}</span>
          </span>
        </div>
        <div className="hidden items-center px-4 py-2.5 md:flex">
          <span className="doc-label">
            Rev <span className="text-print-muted">{DOC_META.rev}</span>
          </span>
        </div>
        <div className="flex items-center px-4 py-2.5">
          <span className="doc-label whitespace-nowrap">
            Sheet <span className="text-print-ink">{String(no).padStart(2, '0')}</span>
            <span className="text-print-faint"> / {String(total).padStart(2, '0')}</span>
          </span>
        </div>
      </header>

      {/* Sheet body */}
      <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-5 py-6 sm:px-10 sm:py-8">{children}</div>

      {/* Document footer strip */}
      <footer className="flex shrink-0 items-center justify-between gap-4 border-t border-print-line px-5 py-2 sm:px-10">
        <span className="doc-label hidden sm:block">
          Official technical documentation retrieval — browser extension
        </span>
        <span className="doc-label">{DOC_META.classification}</span>
        <span className="doc-label">{DOC_META.date}</span>
      </footer>

      <div className="paper-grain" aria-hidden="true" />
    </div>
  );
}

/** Section heading in document style: number, heavy rule, title. */
export function DocHeading({
  no,
  title,
  lead,
}: {
  no: string;
  title: string;
  lead?: string;
}) {
  return (
    <div className="doc-rule mb-6">
      <p className="doc-section-no">{no}</p>
      <h2 className="doc-h2">{title}</h2>
      {lead && <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-print-muted">{lead}</p>}
    </div>
  );
}

/** Rotated ink stamp, like an approval mark on a printed document. */
export function Stamp({ lines, className = '' }: { lines: string[]; className?: string }) {
  return (
    <div
      className={`pointer-events-none select-none border-2 border-print-stamp/70 px-3 py-1.5 text-center font-mono text-[10px] font-bold uppercase leading-snug tracking-[0.14em] text-print-stamp/80 ${className}`}
      style={{ transform: 'rotate(-7deg)', borderRadius: '3px' }}
      aria-hidden="true"
    >
      {lines.map((l) => (
        <span key={l} className="block">
          {l}
        </span>
      ))}
    </div>
  );
}
