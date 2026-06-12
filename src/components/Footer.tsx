import { FOOTER_LINKS, STORE_URL } from '../lib/data';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] py-12">
      <div className="mx-auto flex max-w-page flex-col items-center gap-8 px-5 sm:px-8 lg:flex-row lg:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 text-xs font-extrabold text-ink-950">
            DF
          </span>
          <div>
            <p className="text-sm font-bold text-slate-200">Datasheet Finder</p>
            <p className="text-xs text-slate-600">
              Official technical documentation, found in seconds.
            </p>
          </div>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
            {FOOTER_LINKS.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  {...(l.href.startsWith('http')
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                  className="text-sm text-slate-500 transition-colors hover:text-cyan-300"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mx-auto mt-10 flex max-w-page flex-col items-center justify-between gap-3 border-t border-white/[0.05] px-5 pt-6 text-xs text-slate-600 sm:flex-row sm:px-8">
        <p>© {new Date().getFullYear()} Datasheet Finder. All rights reserved.</p>
        <p>
          Available on the{' '}
          <a
            href={STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-slate-400 transition-colors hover:text-cyan-300"
          >
            Chrome Web Store
          </a>
        </p>
      </div>
    </footer>
  );
}
