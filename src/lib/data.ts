/** Single source of truth for all landing-page copy and demo content. */

export const STORE_URL =
  'https://chromewebstore.google.com/detail/njilepagmjldaijldafbelpbojjnhgna';

export interface DemoResult {
  title: string;
  source: string;
  type: 'PDF' | 'Specs' | 'Manual';
  size?: string;
}

export interface DemoSearch {
  query: string;
  vendor: string;
  results: DemoResult[];
}

/** Queries cycled in the hero's live search demonstration. */
export const DEMO_SEARCHES: DemoSearch[] = [
  {
    query: 'Dell PowerEdge R760',
    vendor: 'Dell',
    results: [
      { title: 'PowerEdge R760 Spec Sheet', source: 'dell.com', type: 'PDF', size: '1.2 MB' },
      { title: 'PowerEdge R760 Technical Guide', source: 'dell.com', type: 'PDF', size: '4.8 MB' },
      { title: 'PowerEdge R760 Installation Manual', source: 'dell.com', type: 'Manual' },
    ],
  },
  {
    query: 'Lenovo ThinkSystem SR650 V3',
    vendor: 'Lenovo',
    results: [
      { title: 'ThinkSystem SR650 V3 Datasheet', source: 'lenovo.com', type: 'PDF', size: '0.9 MB' },
      { title: 'SR650 V3 Product Guide', source: 'lenovopress.lenovo.com', type: 'Specs' },
      { title: 'SR650 V3 Setup Guide', source: 'lenovo.com', type: 'Manual' },
    ],
  },
  {
    query: 'Konica Minolta bizhub C250i',
    vendor: 'Konica Minolta',
    results: [
      { title: 'bizhub C250i Brochure', source: 'konicaminolta.eu', type: 'PDF', size: '2.1 MB' },
      { title: 'bizhub C250i Specifications', source: 'konicaminolta.com', type: 'Specs' },
      { title: 'bizhub C250i Quick Guide', source: 'konicaminolta.eu', type: 'Manual' },
    ],
  },
  {
    query: 'Cisco Catalyst C9300-48P',
    vendor: 'Cisco',
    results: [
      { title: 'Catalyst 9300 Series Data Sheet', source: 'cisco.com', type: 'PDF', size: '1.6 MB' },
      { title: 'Catalyst 9300 Hardware Installation Guide', source: 'cisco.com', type: 'Manual' },
      { title: 'Catalyst 9300 At-a-Glance', source: 'cisco.com', type: 'PDF', size: '0.4 MB' },
    ],
  },
  {
    query: 'HPE ProLiant DL380 Gen11',
    vendor: 'HPE',
    results: [
      { title: 'HPE ProLiant DL380 Gen11 Data Sheet', source: 'hpe.com', type: 'PDF', size: '1.1 MB' },
      { title: 'DL380 Gen11 QuickSpecs', source: 'hpe.com', type: 'Specs' },
      { title: 'DL380 Gen11 User Guide', source: 'support.hpe.com', type: 'Manual' },
    ],
  },
  {
    query: 'APC Smart-UPS SRT 3000VA',
    vendor: 'APC',
    results: [
      { title: 'Smart-UPS SRT 3000VA Technical Specifications', source: 'apc.com', type: 'PDF', size: '0.7 MB' },
      { title: 'SRT3000XLI Product Overview', source: 'apc.com', type: 'Specs' },
      { title: 'Smart-UPS SRT Installation Guide', source: 'apc.com', type: 'Manual' },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* "Console" edition content (redesigned main page)                            */
/* -------------------------------------------------------------------------- */

/**
 * Chapter index for the embedded promo film. Timestamps mirror the GSAP scene
 * timeline in promo-video/index.html (30 s master timeline) so the on-page
 * chapter rail stays in lock-step with the rendered MP4.
 */
export interface FilmChapter {
  at: number; // scene start, seconds
  code: string;
  title: string;
  desc: string;
}

export const FILM_CHAPTERS: FilmChapter[] = [
  {
    at: 2.7,
    code: 'CH-01',
    title: 'Every document type',
    desc: 'Datasheets, spec sheets, manuals, technical PDFs and EU Declarations of Conformity.',
  },
  {
    at: 6.3,
    code: 'CH-02',
    title: 'Start from any page',
    desc: 'Right-click a selection, auto-detect the product on the page, or hit Ctrl+Shift+F.',
  },
  {
    at: 10.5,
    code: 'CH-03',
    title: 'It writes the perfect search',
    desc: 'Manufacturer detected automatically; five precision queries built for you.',
  },
  {
    at: 14.9,
    code: 'CH-04',
    title: 'Ranked by confidence',
    desc: 'Every result scored 0–100. Official manufacturer PDFs rise to the top.',
  },
  {
    at: 19.3,
    code: 'CH-05',
    title: 'Document types, grouped',
    desc: 'Tick what you need — results return in collapsible, independently scored sections.',
  },
  {
    at: 23.1,
    code: 'CH-06',
    title: 'Free. Private. No account.',
    desc: 'Works out of the box. No tracking, no analytics — nothing leaves your browser.',
  },
];

export const FILM_DURATION = 30;

/** Coverage manifest — deliberately vendor-neutral. */
export const COVERAGE_INDEX = [
  { no: '01', name: 'Servers', desc: 'rack & tower compute' },
  { no: '02', name: 'Storage', desc: 'SAN, NAS & enterprise arrays' },
  { no: '03', name: 'Networking', desc: 'switching, routing & security' },
  { no: '04', name: 'Printers', desc: 'business MFPs & imaging' },
  { no: '05', name: 'Workstations', desc: 'high-end client compute' },
  { no: '06', name: 'Desktops', desc: 'business desktop fleets' },
  { no: '07', name: 'Laptops', desc: 'mobile enterprise fleets' },
  { no: '08', name: 'UPS & power', desc: 'datacenter & facility power' },
] as const;

/** Terse data points woven inline instead of a centered stats band. */
export const READOUTS = [
  { value: '50K+', label: 'products searchable' },
  { value: '~3s', label: 'highlight to PDF' },
  { value: '$0', label: 'forever, no account' },
] as const;

export const CATEGORIES = [
  { name: 'Servers', desc: 'Dell PowerEdge · HPE ProLiant · Lenovo ThinkSystem', icon: 'server' },
  { name: 'Storage', desc: 'SAN, NAS & enterprise arrays', icon: 'storage' },
  { name: 'Networking', desc: 'Cisco · Juniper · Fortinet', icon: 'network' },
  { name: 'Printers', desc: 'Konica Minolta & business MFPs', icon: 'printer' },
  { name: 'Workstations', desc: 'Precision · Z by HP · ThinkStation', icon: 'workstation' },
  { name: 'Desktops', desc: 'OptiPlex · EliteDesk · ThinkCentre', icon: 'desktop' },
  { name: 'Laptops', desc: 'Latitude · EliteBook · ThinkPad', icon: 'laptop' },
  { name: 'UPS Systems', desc: 'APC & datacenter power', icon: 'ups' },
] as const;

export const PROBLEMS = [
  {
    title: 'Dead manufacturer links',
    desc: 'Bookmarked spec pages that 404 the moment a product line gets refreshed.',
    icon: 'link-broken',
  },
  {
    title: 'Hidden documentation portals',
    desc: 'Datasheets buried five clicks deep behind regional sites and partner logins.',
    icon: 'maze',
  },
  {
    title: 'Outdated PDFs',
    desc: 'Third-party mirrors serving spec sheets from two hardware generations ago.',
    icon: 'clock',
  },
  {
    title: 'Endless Google searches',
    desc: 'Ten tabs of resellers and forums before you reach an official source.',
    icon: 'tabs',
  },
  {
    title: 'Inconsistent product naming',
    desc: 'SKUs, marketing names and part numbers that never match the documentation.',
    icon: 'shuffle',
  },
  {
    title: 'Lost procurement time',
    desc: 'Quotes and proposals stalled while you hunt for a single spec confirmation.',
    icon: 'hourglass',
  },
] as const;

export const FEATURES = [
  {
    title: 'Instant Search',
    desc: 'Highlight any product name and find datasheets directly from your browser — no portals, no detours.',
    icon: 'bolt',
  },
  {
    title: 'Official Sources',
    desc: 'Results are ranked to prioritize manufacturer documentation over resellers and mirrors.',
    icon: 'shield',
  },
  {
    title: 'One-Click Access',
    desc: 'Open PDFs instantly in a clean viewer, save favorites, or export results to CSV.',
    icon: 'cursor',
  },
  {
    title: 'Enterprise Coverage',
    desc: 'Tuned for Dell, HPE, Lenovo, Cisco, Fortinet, Juniper, Konica Minolta, APC and more.',
    icon: 'building',
  },
  {
    title: 'Save Time',
    desc: 'Reduce documentation searches from 10–20 minutes to seconds, every single time.',
    icon: 'timer',
  },
  {
    title: 'Lightweight Extension',
    desc: 'Installs in seconds, runs only when you ask, and never tracks your browsing.',
    icon: 'feather',
  },
] as const;

export const STEPS = [
  {
    step: '01',
    title: 'Highlight a product',
    desc: 'Select any product name, SKU or model number on any web page, email or quote.',
  },
  {
    step: '02',
    title: 'Launch Datasheet Finder',
    desc: 'Right-click and search, or press Ctrl+Shift+F. The extension does the rest.',
  },
  {
    step: '03',
    title: 'Get official docs',
    desc: 'Datasheets, manuals and spec sheets from official sources — ranked and ready to open.',
  },
] as const;

export const STATS = [
  { value: 50, suffix: 'K+', label: 'Enterprise products searchable', sub: 'servers to UPS systems' },
  { value: 3, prefix: '~', suffix: 's', label: 'Average time to documentation', sub: 'from highlight to PDF' },
  { value: 15, suffix: ' min', label: 'Saved per documentation search', sub: 'versus manual hunting' },
  { value: 100, suffix: '%', label: 'Free for IT professionals', sub: 'no account, no tracking' },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      'We process dozens of hardware quotes a week. Datasheet Finder turned spec verification from a 15-minute chore into a 5-second reflex. It paid for itself on day one — and it’s free.',
    name: 'Marcus Reiner',
    role: 'IT Procurement Manager',
    company: 'Enterprise Manufacturing Group',
    initials: 'MR',
  },
  {
    quote:
      'Designing a datacenter refresh means living in datasheets. Highlighting a model number and getting the official Lenovo or Cisco PDF instantly is exactly the tool I didn’t know I needed.',
    name: 'Priya Sharma',
    role: 'Solutions Architect',
    company: 'Cloud Infrastructure Consultancy',
    initials: 'PS',
  },
  {
    quote:
      'No more digging through support portals to find power draw or rail-kit specs. I highlight the SKU in the ticket, hit the shortcut, done. It’s become muscle memory.',
    name: 'Tomáš Novák',
    role: 'Systems Administrator',
    company: 'Regional Healthcare Provider',
    initials: 'TN',
  },
  {
    quote:
      'Our techs support hardware from eight different vendors across client sites. One extension that finds official docs for all of them is a genuine force multiplier for an MSP.',
    name: 'Dana Whitfield',
    role: 'MSP Engineer',
    company: 'Managed Services Provider',
    initials: 'DW',
  },
] as const;

export const FAQS = [
  {
    q: 'Is Datasheet Finder free?',
    a: 'Yes — completely free. It works out of the box with no API keys, subscriptions or hidden costs. Optional premium search providers can be configured, but the default setup costs nothing.',
  },
  {
    q: 'Which manufacturers are supported?',
    a: 'Virtually any manufacturer. The extension is specifically tuned for enterprise vendors like Dell, HPE, Lenovo, Cisco, Fortinet, Juniper, Konica Minolta and APC, and it always prioritizes official manufacturer domains in results.',
  },
  {
    q: 'Does it only search PDFs?',
    a: 'No. Datasheet PDFs are prioritized because that’s what IT professionals usually need, but results also include official spec pages, manuals, quick start guides, product briefs and EU Declarations of Conformity.',
  },
  {
    q: 'Do I need an account?',
    a: 'No account, sign-up or login required. Install the extension and start searching immediately. Your searches and favorites stay local in your browser.',
  },
  {
    q: 'Can it search using SKUs and part numbers?',
    a: 'Yes. Search by product name, model number, SKU, part number or manufacturer name. Highlight it on any page and right-click, press Ctrl+Shift+F, or type it into the popup directly.',
  },
] as const;

/* -------------------------------------------------------------------------- */
/* "Interactive datasheet" edition content                                     */
/* -------------------------------------------------------------------------- */

export const DOC_META = {
  docNo: 'DF-LP-001',
  rev: '1.0.1',
  date: '2026-06',
  classification: 'PUBLIC RELEASE',
} as const;

/** §1 Scope of coverage — spec-sheet rows instead of category cards. */
export const SCOPE_ROWS = [
  { no: '1.1', domain: 'Compute — rack & tower servers', lines: 'Dell PowerEdge · HPE ProLiant · Lenovo ThinkSystem' },
  { no: '1.2', domain: 'Storage — SAN, NAS & arrays', lines: 'PowerVault · MSA · Alletra · ThinkSystem DE/DM' },
  { no: '1.3', domain: 'Network & security', lines: 'Cisco Catalyst/Nexus · Juniper EX/SRX · FortiGate' },
  { no: '1.4', domain: 'Print & imaging', lines: 'Konica Minolta bizhub · business MFPs' },
  { no: '1.5', domain: 'Workstations & client compute', lines: 'Precision · Z by HP · ThinkStation · OptiPlex · Latitude · ThinkPad' },
  { no: '1.6', domain: 'Power & facility', lines: 'APC Smart-UPS · datacenter power distribution' },
] as const;

/** §2 Problem statement — failure-mode table. */
export const FAILURE_MODES = [
  { ref: 'FM-01', mode: 'Dead manufacturer links', effect: 'Bookmarked spec pages return 404 after every product-line refresh.' },
  { ref: 'FM-02', mode: 'Hidden documentation portals', effect: 'Datasheets buried five clicks deep behind regional sites and partner logins.' },
  { ref: 'FM-03', mode: 'Outdated third-party PDFs', effect: 'Mirrors serve spec sheets from two hardware generations ago.' },
  { ref: 'FM-04', mode: 'Unbounded web searches', effect: 'Ten tabs of resellers and forums before one official source appears.' },
  { ref: 'FM-05', mode: 'Inconsistent product naming', effect: 'SKUs, marketing names and part numbers never match the documentation.' },
  { ref: 'FM-06', mode: 'Procurement delay', effect: 'Quotes and proposals stall on a single unverified specification.' },
] as const;

/** §3 Functional specifications — parameter/specification rows. */
export const SPEC_ROWS = [
  { no: '3.1', param: 'Search initiation', spec: 'Highlight any product name, SKU or part number → right-click, press Ctrl+Shift+F, or type into the popup.' },
  { no: '3.2', param: 'Source ranking', spec: 'Official manufacturer domains are detected and prioritized above resellers, mirrors and forums.' },
  { no: '3.3', param: 'Document access', spec: 'One-click PDF open in a clean viewer; favorites and CSV export included.' },
  { no: '3.4', param: 'Vendor coverage', spec: 'Tuned for Dell, HPE, Lenovo, Cisco, Fortinet, Juniper, Konica Minolta, APC — works with virtually any manufacturer.' },
  { no: '3.5', param: 'Document types', spec: 'Datasheets, spec sheets, manuals, quick start guides, product briefs, EU Declarations of Conformity.' },
  { no: '3.6', param: 'Footprint', spec: 'Lightweight Manifest V3 extension. Runs only on demand; no tracking, no background page reads.' },
] as const;

/** §5 Performance characteristics — min/typ/max table, like a real datasheet. */
export const PERFORMANCE_ROWS = [
  { param: 'Time to official document', cond: 'from text selection', min: '—', typ: '3', max: '10', unit: 's' },
  { param: 'Enterprise products covered', cond: 'all categories, §1', min: '50 000', typ: '—', max: '—', unit: 'items' },
  { param: 'Time saved per lookup', cond: 'vs. manual portal search', min: '10', typ: '15', max: '20', unit: 'min' },
  { param: 'Installation time', cond: 'Chrome Web Store', min: '—', typ: '10', max: '—', unit: 's' },
  { param: 'Cost', cond: 'all features, §3', min: '0', typ: '0', max: '0', unit: 'USD' },
  { param: 'Account / sign-up required', cond: '—', min: '—', typ: 'NO', max: '—', unit: '—' },
] as const;

/** §8 Ordering information. */
export const ORDERING_ROWS = [
  { label: 'Part number', value: 'DF-CHROME' },
  { label: 'Description', value: 'Datasheet Finder browser extension, full feature set' },
  { label: 'Availability', value: 'Chrome Web Store — immediate' },
  { label: 'Unit price', value: '0.00 USD' },
  { label: 'License', value: 'Free for personal and commercial use' },
] as const;

export const REVISION_HISTORY = [
  { rev: '1.0.0', date: '2026-06', note: 'Initial public release.' },
  { rev: '1.0.1', date: '2026-06', note: 'Search-provider improvements; popup refinements. Current.' },
] as const;

export const FOOTER_LINKS = [
  { label: 'Product', href: '#hero' },
  { label: 'Features', href: '#solution' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Privacy Policy', href: '#privacy' },
  { label: 'Contact', href: 'mailto:tauriwownak@gmail.com' },
  { label: 'Chrome Web Store', href: STORE_URL },
] as const;
