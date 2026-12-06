import { useCallback, useEffect, useState } from 'react';
import Lenis from 'lenis';
import { LiquidGlassNav } from './components/LiquidGlassNav';
import { SkyHero } from './components/SkyHero';
import { HeroIntroCopy, TechStackStrip } from './components/IntroAndLogos';
import { FeaturesSection } from './components/FeaturesSection';
import { OfferProcessFaqSection } from './components/OfferProcessFaqSection';
import { NightBand } from './components/NightBand';
import { ContactModal } from './components/ContactModal';
import { LegalModal, type LegalDocType } from './components/LegalModal';

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  const openWorkflowModal = useCallback(() => {
    setContactOpen(true);
  }, []);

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
        {/* Centered Cal.com-style Liquid Glass Nav */}
        <LiquidGlassNav onContactClick={openWorkflowModal} onNavigate={scrollToSection} />

        <main>
          {/* Mobile puts headline, explanation & CTA (order-1) before the sky artwork (order-2); Desktop shows sky artwork first */}
          <div className="flex flex-col">
            <SkyHero className="order-2 min-[860px]:order-1" />
            <HeroIntroCopy
              onContactClick={openWorkflowModal}
              onExploreDemos={() => scrollToSection('proven-section')}
              className="order-1 min-[860px]:order-2"
            />
            <TechStackStrip className="order-3" />
          </div>

          {/* 4. Services (4 coherent workflow tabs) & 5. Founder-Built Demos */}
          <FeaturesSection onSelectService={openWorkflowModal} />

          {/* 6. Starter Offer (₹15,000), Process (How it works) & FAQ */}
          <OfferProcessFaqSection onDiscussClick={openWorkflowModal} />

          {/* 7. Founder / About Band & 8. Footer */}
          <NightBand
            onContactClick={openWorkflowModal}
            onNavigate={scrollToSection}
            onOpenLegal={(doc) => setLegalDoc(doc)}
          />
        </main>

        {/* 9. Shortened Workflow Enquiry Modal */}
        <ContactModal
          isOpen={contactOpen}
          onClose={() => setContactOpen(false)}
          onOpenPrivacy={() => setLegalDoc('privacy')}
        />

        {/* Privacy Notice & Service Terms Modals */}
        <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />
      </div>
    </div>
  );
}
