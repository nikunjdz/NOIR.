import { useCallback, useEffect } from 'react';
import Lenis from 'lenis';
import { ImageRevealBackground } from './components/ImageRevealBackground';
import { Header }             from './components/Header';
import { Hero }               from './components/Hero';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { RedEnding }          from './components/RedEnding';
import { Footer }             from './components/Footer';
import { useTallyPopup }      from './hooks/useTallyPopup';

export default function App() {
  // ── Tally popup for INITIALIZE NOIR ─────────────────────────────────────
  const { openPopup: openTally } = useTallyPopup();

  // ── Lenis smooth scroll ──────────────────────────────────────────────────
  useEffect(() => {
    const isTouch = typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0);

    const lenis = new Lenis(isTouch
      ? {
          duration: 0.9,
          easing: (t) => 1 - Math.pow(1 - t, 3),
          orientation: 'vertical',
          gestureOrientation: 'vertical',
          smoothWheel: false,
          touchMultiplier: 1.8,
          infinite: false,
        }
      : {
          duration: 1.15,
          easing: (t) => 1 - Math.pow(1 - t, 4),
          orientation: 'vertical',
          gestureOrientation: 'vertical',
          smoothWheel: true,
          wheelMultiplier: 1.1,
          infinite: false,
        }
    );

    (window as any).__lenis = lenis;

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      delete (window as any).__lenis;
    };
  }, []);

  // ── Scroll to capabilities section ──────────────────────────────────────
  const handleScrollToSystems = useCallback(() => {
    const el = document.getElementById('capabilities-section');
    if ((window as any).__lenis && el) {
      (window as any).__lenis.scrollTo(el, { offset: 0, duration: 1.2 });
    } else if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div
      id="noir-root"
      className="min-h-screen bg-white text-black font-jakarta flex flex-col relative overflow-x-clip selection:bg-red-600 selection:text-white"
    >
      {/* 1. White Hero Section with Interactive Mouse Spotlight Background */}
      <div className="relative w-full min-h-[100dvh] flex flex-col justify-between bg-white">
        <ImageRevealBackground />

        {/* Page Header */}
        <Header onContactClick={openTally} />

        {/* Main Hero View */}
        <main className="flex-1 flex flex-col justify-between relative z-10">
          <Hero
            onContactClick={openTally}
            onExploreClick={handleScrollToSystems}
          />
        </main>
      </div>

      {/* 2. Capabilities & Core Architecture Overview */}
      <CapabilitiesSection onSelectService={openTally} />

      {/* 3. Solid #FF0000 Red Ending Section */}
      <RedEnding />

      {/* 4. Footer */}
      <Footer />
    </div>
  );
}
