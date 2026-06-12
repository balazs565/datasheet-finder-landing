import { useEffect, useState } from 'react';
import { STORE_URL } from '../lib/data';

const LINKS = [
  { label: 'Demo', href: '#film' },
  { label: 'Workflow', href: '#workflow' },
  { label: 'Coverage', href: '#coverage' },
  { label: 'FAQ', href: '#faq' },
];

/** Slim top bar: wordmark cluster left, links + CTA right, hairline below. */
export default function SiteNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      id="site-nav"
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled ? 'border-white/[0.08] bg-ink-950/80 backdrop-blur-xl' : 'border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-page items-center gap-8 px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-tr-xl bg-cyan-300 font-display text-[13px] font-bold text-ink-950">
            DF
          </span>
          <span className="whitespace-nowrap font-display text-[15px] font-semibold tracking-tight text-slate-100">
            Datasheet Finder
          </span>
          <span className="mt-px hidden font-mono text-[10px] uppercase tracking-[0.2em] text-slate-600 md:inline">
            rev 1.0.1
          </span>
        </a>

        <div className="ml-auto hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-[12px] uppercase tracking-[0.16em] text-slate-400 transition-colors hover:text-cyan-200"
            >
              {l.label}
            </a>
          ))}
        </div>

        <a
          href={STORE_URL}
          target="_blank"
          rel="noreferrer"
          className="btn-con-primary ml-auto whitespace-nowrap !px-3 !py-2 !text-[11px] sm:!px-4 sm:!text-[13px] md:ml-0"
        >
          Add to Chrome
        </a>
      </nav>
    </header>
  );
}
