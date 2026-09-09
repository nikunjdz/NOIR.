import { useState, useCallback, useEffect } from 'react';
import Lenis from 'lenis';
import { ToastMessage } from './types';
import { ImageRevealBackground } from './components/ImageRevealBackground';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ScrollVideoSection } from './components/ScrollVideoSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { RedEnding } from './components/RedEnding';
import { Footer } from './components/Footer';
import { ContactModal } from './components/ContactModal';
import { ToastContainer } from './components/Toast';

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>('N8N Workflow Automations');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Initialize Lenis for buttery smooth scrolling on all devices
  useEffect(() => {
    const isTouch = typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0);

    const lenis = new Lenis(isTouch
      ? {
          // Touch-friendly: shorter duration keeps it feeling native
          duration: 0.9,
          // Smooth cubic ease — natural deceleration on mobile
          easing: (t) => 1 - Math.pow(1 - t, 3),
          orientation: 'vertical',
          gestureOrientation: 'vertical',
          smoothWheel: false,  // wheels are rare on mobile
          touchMultiplier: 1.8,
          infinite: false,
        }
      : {
          // Desktop: longer glide, expo ease-out for premium feel
          duration: 1.15,
          easing: (t) => 1 - Math.pow(1 - t, 4),
          orientation: 'vertical',
          gestureOrientation: 'vertical',
          smoothWheel: true,
          wheelMultiplier: 1.1,
          infinite: false,
        }
    );

    // Make lenis available globally for programmatic scrolling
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

  const showToast = useCallback((text: string) => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 5);
    setToasts((prev) => [...prev, { id, text }]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }, []);

  const handleOpenContact = useCallback((serviceName?: string) => {
    if (serviceName) {
      setSelectedService(serviceName);
    }
    setIsContactOpen(true);
  }, []);

  const handleContactSubmit = useCallback(
    (data: { name: string; email: string; service: string; budget: string; note: string }) => {
      showToast(`Telemetry transmitted: We will review ${data.name}'s system request within 24h.`);
    },
    [showToast]
  );

  const handleScrollToSystems = useCallback(() => {
    const el = document.getElementById('scroll-video-engine');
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
      {/* 1. White Starting Theme Hero Section with Interactive Mouse Spotlight Background */}
      <div className="relative w-full min-h-[100dvh] flex flex-col justify-between bg-white">
        <ImageRevealBackground />

        {/* Page Header */}
        <Header onContactClick={() => handleOpenContact()} />

        {/* Main Hero View */}
        <main className="flex-1 flex flex-col justify-between relative z-10">
          <Hero
            onContactClick={() => handleOpenContact()}
            onExploreClick={handleScrollToSystems}
          />
        </main>
      </div>

      {/* 2. Full 3D Scroll Glitch Video Scrubbing Section */}
      <ScrollVideoSection />

      {/* 3. Capabilities & Core Architecture Overview */}
      <CapabilitiesSection onSelectService={handleOpenContact} />

      {/* 4. Solid #FF0000 Red Ending Section & Video Blend with Motion Animations */}
      <RedEnding />

      {/* 5. Apple-grade Minimalist Footer */}
      <Footer />

      {/* 6. Contact / Initialize Modal */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        onSubmit={handleContactSubmit}
        preselectedService={selectedService}
      />

      {/* 7. System Toast Notifications */}
      <ToastContainer toasts={toasts} />
    </div>
  );
}
