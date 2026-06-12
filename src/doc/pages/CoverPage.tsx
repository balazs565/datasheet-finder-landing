import { STORE_URL } from '../../lib/data';
import { useDoc } from '../DocContext';
import { Stamp } from '../Sheet';
import TraceDemo from '../TraceDemo';

const VENDOR_LINE = 'DELL · HPE · LENOVO · CISCO · FORTINET · JUNIPER · KONICA MINOLTA · APC';

export default function CoverPage() {
  const { goTo } = useDoc();

  return (
    <div className="relative grid items-center gap-8 lg:grid-cols-[1.04fr_0.96fr] lg:gap-12">
      <Stamp
        lines={['Free', 'No account required']}
        className="absolute -top-1 right-0 hidden xl:block"
      />

      <div>
        <p className="doc-label">Product brief — browser extension</p>
        <h1 className="mt-4 text-balance text-4xl font-extrabold leading-[1.05] tracking-tight text-print-ink sm:text-5xl lg:text-[3.4rem]">
          Find official datasheets in&nbsp;seconds.
        </h1>

        <div className="mt-5 border-l-2 border-print-blue pl-4">
          <p className="doc-label mb-1">Abstract</p>
          <p className="max-w-xl text-[14px] leading-relaxed text-print-muted">
            Stop wasting time searching through manufacturer websites, outdated PDFs, and endless
            Google results. Datasheet Finder helps IT professionals instantly locate official
            technical documentation directly from Chrome.
          </p>
        </div>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href={STORE_URL} target="_blank" rel="noopener noreferrer" className="btn-ink whitespace-nowrap">
            Install Chrome Extension
          </a>
          <button type="button" onClick={() => goTo(4)} className="btn-outline-ink whitespace-nowrap">
            View operating procedure ↓
          </button>
        </div>

        <p className="doc-label mt-7 !tracking-[0.13em] text-print-faint">
          Applies to: <span className="text-print-muted">{VENDOR_LINE}</span>
        </p>
      </div>

      <div className="relative xl:mr-32">
        <TraceDemo />
        {/* Engineering callout annotations — live in the sheet's right margin */}
        <div className="absolute left-full top-12 hidden items-center gap-1.5 xl:flex" aria-hidden="true">
          <span className="h-px w-6 bg-print-faint/60" />
          <span className="doc-label whitespace-nowrap">Query input</span>
        </div>
        <div className="absolute bottom-16 left-full hidden items-center gap-1.5 xl:flex" aria-hidden="true">
          <span className="h-px w-6 bg-print-blue/60" />
          <span className="doc-label whitespace-nowrap text-print-blue">
            Source verified
          </span>
        </div>
        <p className="mt-2 text-right font-mono text-[10px] uppercase tracking-[0.14em] text-print-faint">
          Continuous demonstration — queries cycle automatically
        </p>
      </div>
    </div>
  );
}
