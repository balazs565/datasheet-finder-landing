import BackgroundFX from './components/BackgroundFX';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import Problem from './components/Problem';
import Solution from './components/Solution';
import HowItWorks from './components/HowItWorks';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import Faq from './components/Faq';
import FinalCta from './components/FinalCta';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-ink-850 focus:px-4 focus:py-2 focus:text-sm focus:text-cyan-300"
      >
        Skip to content
      </a>
      <BackgroundFX />
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <Categories />
          <Problem />
          <Solution />
          <HowItWorks />
          <Stats />
          <Testimonials />
          <Faq />
          <FinalCta />
        </main>
        <Footer />
      </div>
    </>
  );
}
