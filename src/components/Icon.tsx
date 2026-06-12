/**
 * Minimal inline stroke-icon set (24×24, 1.7px stroke) so the page ships zero
 * icon-font/library bytes. Icons inherit `currentColor`.
 */
const PATHS: Record<string, JSX.Element> = {
  server: (
    <>
      <rect x="3" y="4" width="18" height="7" rx="1.5" />
      <rect x="3" y="13" width="18" height="7" rx="1.5" />
      <path d="M7 7.5h.01M7 16.5h.01M11 7.5h2M11 16.5h2" />
    </>
  ),
  storage: (
    <>
      <ellipse cx="12" cy="5.5" rx="8" ry="2.8" />
      <path d="M4 5.5v6.5c0 1.55 3.58 2.8 8 2.8s8-1.25 8-2.8V5.5" />
      <path d="M4 12v6.5c0 1.55 3.58 2.8 8 2.8s8-1.25 8-2.8V12" />
    </>
  ),
  network: (
    <>
      <rect x="9" y="2.5" width="6" height="5" rx="1.2" />
      <rect x="2.5" y="16.5" width="6" height="5" rx="1.2" />
      <rect x="15.5" y="16.5" width="6" height="5" rx="1.2" />
      <path d="M12 7.5v4m0 0-6.5 5m6.5-5 6.5 5" />
    </>
  ),
  printer: (
    <>
      <path d="M7 8V3.5h10V8" />
      <rect x="3.5" y="8" width="17" height="8" rx="1.5" />
      <path d="M7 13h10v7H7z" />
      <path d="M17 10.8h.01" />
    </>
  ),
  workstation: (
    <>
      <rect x="2.5" y="4" width="14" height="10" rx="1.5" />
      <path d="M9.5 14v3.5m-3.5 0h7" />
      <rect x="18.5" y="6" width="3" height="11.5" rx="1" />
    </>
  ),
  desktop: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="1.5" />
      <path d="M12 16v4m-4.5 0h9" />
    </>
  ),
  laptop: (
    <>
      <rect x="4.5" y="4.5" width="15" height="10" rx="1.5" />
      <path d="M2.5 19.5h19l-2-5h-15z" />
    </>
  ),
  ups: (
    <>
      <rect x="6" y="2.5" width="12" height="19" rx="1.8" />
      <path d="m12.8 7-3 5h4l-3 5" />
    </>
  ),
  'link-broken': (
    <>
      <path d="M9 12h6" opacity="0" />
      <path d="M10.5 6.5 12 5a4 4 0 0 1 5.7 5.7l-1.5 1.5" />
      <path d="M13.5 17.5 12 19a4 4 0 0 1-5.7-5.7l1.5-1.5" />
      <path d="m4 4 2.5 2.5M20 20l-2.5-2.5M15 3.5 14.5 6M9 18l.5 2.5" />
    </>
  ),
  maze: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M8 21v-6h4V9h6M8 3v4h8M3 12h4v5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7v5l3.5 2" />
      <path d="M5 2.5 2.5 5M19 2.5 21.5 5" />
    </>
  ),
  tabs: (
    <>
      <rect x="2.5" y="6.5" width="15" height="13" rx="1.8" />
      <path d="M6.5 6.5v-2A1.8 1.8 0 0 1 8.3 2.7h11.4a1.8 1.8 0 0 1 1.8 1.8V16a1.8 1.8 0 0 1-1.8 1.8h-2.2" />
      <path d="M6 11h8M6 14.5h5" />
    </>
  ),
  shuffle: (
    <>
      <path d="M3 7h3.5L17 17h4" />
      <path d="M3 17h3.5L17 7h4" />
      <path d="m18.5 4.5 2.5 2.5-2.5 2.5M18.5 14.5 21 17l-2.5 2.5" />
    </>
  ),
  hourglass: (
    <>
      <path d="M6.5 3h11M6.5 21h11" />
      <path d="M7.5 3c0 7 4.5 6.5 4.5 9s-4.5 2-4.5 9M16.5 3c0 7-4.5 6.5-4.5 9s4.5 2 4.5 9" />
    </>
  ),
  bolt: <path d="M13 2.5 4.5 13.5H11l-1 8L18.5 10.5H12z" />,
  shield: (
    <>
      <path d="M12 2.5 4.5 5.5v6c0 4.8 3.2 8 7.5 10 4.3-2 7.5-5.2 7.5-10v-6z" />
      <path d="m8.8 11.8 2.2 2.2 4.4-4.5" />
    </>
  ),
  cursor: (
    <>
      <path d="M5 3.5 12 21l2.2-6.8L21 12z" />
      <path d="m14.5 14.5 5 5" />
    </>
  ),
  building: (
    <>
      <rect x="4" y="3" width="12" height="18" rx="1.2" />
      <path d="M16 9h4v12h-4M8 7.5h.01M11.5 7.5h.01M8 11h.01M11.5 11h.01M8 14.5h.01M11.5 14.5h.01M9.5 21v-3.5h1.5V21" />
    </>
  ),
  timer: (
    <>
      <circle cx="12" cy="13.5" r="7.5" />
      <path d="M12 9.5v4l2.8 1.6M9.5 2.5h5M12 2.5V6M18.5 7l1.5-1.5" />
    </>
  ),
  feather: (
    <>
      <path d="M20.5 3.5c-6 0-13 3-14.5 11L4.5 20.5" />
      <path d="M20.5 3.5c0 6-3 13-11 14.5" />
      <path d="M7.5 14.5H14M10 9.5h7.5" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m16.5 16.5 4.5 4.5" />
    </>
  ),
  document: (
    <>
      <path d="M6 2.5h8l4 4v15H6z" />
      <path d="M14 2.5v4h4M9 12h6M9 15.5h6M9 8.5h2" />
    </>
  ),
  chrome: (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <circle cx="12" cy="12" r="3.8" />
      <path d="M12 8.2h8.8M8.7 13.9 4.3 6.3M14.6 14.9l-4.4 7.6" />
    </>
  ),
  play: <path d="M8 5.5v13l10-6.5z" />,
  check: <path d="m4.5 12.5 5 5 10-11" />,
  arrow: <path d="M4 12h16m-6-6 6 6-6 6" />,
  download: <path d="M12 3v12m-5-5 5 5 5-5M4.5 20.5h15" />,
  external: (
    <>
      <path d="M14 4h6v6" />
      <path d="M20 4 11 13" />
      <path d="M19 14v5.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 3 19.5v-13A1.5 1.5 0 0 1 4.5 5H10" />
    </>
  ),
  star: (
    <path d="m12 3 2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 16.8 6.4 20l1.3-6.2L3 9.5l6.3-.7z" />
  ),
  pdf: (
    <>
      <path d="M6 2.5h8l4 4v15H6z" />
      <path d="M14 2.5v4h4" />
      <path d="M8.5 16.5v-4h1.4a1.3 1.3 0 0 1 0 2.6H8.5M12.8 16.5v-4h1a1.7 2 0 0 1 0 4z" opacity="0.9" />
    </>
  ),
};

export function Icon({
  name,
  className = 'h-6 w-6',
  strokeWidth = 1.7,
}: {
  name: keyof typeof PATHS | string;
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {PATHS[name] ?? null}
    </svg>
  );
}
