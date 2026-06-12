import Backdrop from './Backdrop';
import SiteNav from './SiteNav';
import PaperIntro from './PaperIntro';
import Hero from './Hero';
import FilmReel from './FilmReel';
import HowItWorks from './HowItWorks';
import Coverage from './Coverage';
import Faq from './Faq';
import Closing from './Closing';

/** Redesigned "console" edition — served at /. */
export default function SiteApp() {
  return (
    <div className="font-display">
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink-850 focus:px-4 focus:py-2 focus:text-sm focus:text-cyan-300"
      >
        Skip to content
      </a>
      <Backdrop />
      <div className="relative z-10">
        <SiteNav />
        <main>
          <PaperIntro>
            <Hero />
          </PaperIntro>
          <FilmReel />
          <HowItWorks />
          <Coverage />
          <Faq />
        </main>
        <Closing />
      </div>
    </div>
  );
}
