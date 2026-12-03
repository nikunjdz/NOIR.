import { useCallback, useEffect } from 'react';
import Lenis from 'lenis';
import { LiquidGlassNav } from './components/LiquidGlassNav';
import { SkyHero } from './components/SkyHero';
import { IntroAndLogos } from './components/IntroAndLogos';
import { FeaturesSection } from './components/FeaturesSection';
import { NightBand } from './components/NightBand';
import { useTallyPopup } from './hooks/useTallyPopup';

export default function App() {
  // ── Tally popup for INITIALIZE NOIR ─────────────────────────────────────
  const { openPopup: openTally } = useTallyPopup();

  // ── Lenis smooth scroll ──────────────────────────────────────────────────
  useEffect(() => {
    const isTouch =
      typeof window !== 'undefined' &&
      ('ontouchstart' in window || navigator.maxTouchPoints > 0);

    const lenis = new Lenis(
      isTouch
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

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if ((window as any).__lenis && el) {
      (window as any).__lenis.scrollTo(el, { offset: 0, duration: 1.2 });
    } else if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div id="noir-root" className="min-h-screen w-full bg-white">
      <div className="sky-sheet">
        {/* Centered Cal.com-style Liquid Glass Nav with Stüssy-style NOIR logo */}
        <LiquidGlassNav onContactClick={openTally} onNavigate={scrollToSection} />

        <main>
          {/* 1. WebGL Torn-Paper Sky Hero */}
          <SkyHero />

          {/* 2. Intro Row, Serif Headline & Marquee Logo Strip */}
          <IntroAndLogos />

          {/* 3. Tabbed Capabilities, Statues + Glass Chart & Proven Systems */}
          <FeaturesSection onSelectService={openTally} />

          {/* 4. Night Band Torn Sky-to-Stars + Manifesto & Footer */}
          <NightBand onContactClick={openTally} onNavigate={scrollToSection} />
        </main>
      </div>
    </div>
  );
}
