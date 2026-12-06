import { SkyTearCanvas } from './SkyTearCanvas';

export function SkyHero({ className = '' }: { className?: string }) {
  return (
    <section
      id="hero-section"
      className={`relative w-full overflow-hidden h-[320px] sm:h-[380px] min-[860px]:h-[clamp(480px,52vw,90svh)] ${className}`}
    >
      {/* Full-bleed WebGL Torn-Paper Sky Canvas */}
      <SkyTearCanvas mode="hero" className="w-full h-full" />

      {/* Bottom centre editorial caption */}
      <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 z-10 text-white text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] font-sans-tight font-medium text-center px-4 w-full max-w-[680px] drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)]">
        LESS REPETITIVE WORK. MORE TIME TO RUN YOUR BUSINESS.
      </div>
    </section>
  );
}
