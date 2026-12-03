import { useCallback, useState } from 'react';
import { SkyTearCanvas } from './SkyTearCanvas';

export function SkyHero() {
  const [hintHidden, setHintHidden] = useState(false);

  const handleFirstMove = useCallback(() => {
    setHintHidden(true);
  }, []);

  return (
    <section
      id="hero-section"
      className="relative w-full overflow-hidden"
      style={{
        height: 'clamp(480px, 52vw, 90svh)',
      }}
    >
      {/* Full-bleed WebGL Torn-Paper Sky Canvas */}
      <SkyTearCanvas
        mode="hero"
        onFirstMove={handleFirstMove}
        className="w-full h-full"
      />

      {/* Bottom centre hint */}
      <div
        className={`pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 z-10 text-white text-[11px] uppercase tracking-[0.14em] font-sans-tight font-medium drop-shadow-[0_1px_3px_rgba(0,0,0,0.35)] transition-opacity duration-500 ${
          hintHidden ? 'opacity-0' : 'opacity-95'
        }`}
      >
        Move to tear the sky
      </div>
    </section>
  );
}
