import { useEffect, useRef, useState } from 'react';
import { SkyTearCanvas } from './SkyTearCanvas';

interface NightBandProps {
  onContactClick: () => void;
  onNavigate: (id: string) => void;
}

export function NightBand({ onContactClick, onNavigate }: NightBandProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="red-manifesto-section"
      className="w-full bg-white pt-16 sm:pt-24 pb-6"
    >
      {/* Full-bleed Night Band Torn Sky-to-Stars Shader */}
      <div
        className="relative w-full overflow-hidden"
        style={{
          height: 'clamp(340px, 34vw, 520px)',
        }}
      >
        <SkyTearCanvas mode="night" className="w-full h-full" />

        {/* Overlay content in white */}
        <div className="pointer-events-none absolute inset-0 z-10 px-4 py-7 sm:px-8 sm:py-10 lg:px-14 lg:py-12 flex flex-col justify-between">
          {/* Top-left serif headline */}
          <h2
            className="font-serif-editorial text-white m-0 drop-shadow-[0_2px_14px_rgba(0,0,0,0.35)]"
            style={{
              fontSize: 'clamp(36px, 4.4vw, 64px)',
              lineHeight: 0.98,
              letterSpacing: '-0.04em',
            }}
          >
            <span className="line-mask">
              <span className={`line-mask-inner ${visible ? 'is-visible' : ''}`}>
                Eliminate Chaos,
              </span>
            </span>
            <span className="line-mask">
              <span
                className={`line-mask-inner ${visible ? 'is-visible' : ''}`}
                style={{ transitionDelay: '90ms' }}
              >
                Restore Balance
              </span>
            </span>
          </h2>

          {/* Bottom row: Manifesto sentence left + White Contact/Initialize button right */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <p className="font-sans-tight text-white/95 text-[14.5px] sm:text-[16px] leading-[1.45] max-w-[440px] m-0 drop-shadow-[0_1px_6px_rgba(0,0,0,0.4)]">
              We engineered an autonomous architecture that operates silently in the
              background — so your business serves your life, not consumes it. (N.J.O)
            </p>

            <button
              type="button"
              onClick={onContactClick}
              className="pointer-events-auto self-start sm:self-auto h-[48px] px-7 bg-white hover:bg-[#2b8bf2] text-[#14161c] hover:text-white font-sans-tight font-medium text-[15px] tracking-[-0.01em] border-0 cursor-pointer transition-colors duration-200 shrink-0"
            >
              Initialize NOIR
            </button>
          </div>
        </div>
      </div>

      {/* Footer row */}
      <footer
        id="noir-footer"
        className="w-full px-4 sm:px-8 lg:px-14 pt-6 pb-2 flex flex-col sm:flex-row items-center justify-between gap-3 text-[13.5px] text-[#7b7f8a] font-sans-tight"
      >
        <div>&copy; {new Date().getFullYear()} NOIR Systems</div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate('features-section')}
            className="bg-transparent border-0 p-0 text-[#7b7f8a] hover:text-[#14161c] cursor-pointer text-[13.5px] font-sans-tight transition-colors"
          >
            Systems
          </button>
          <span>&middot;</span>
          <button
            type="button"
            onClick={() => onNavigate('proven-section')}
            className="bg-transparent border-0 p-0 text-[#7b7f8a] hover:text-[#14161c] cursor-pointer text-[13.5px] font-sans-tight transition-colors"
          >
            Deployments
          </button>
          <span>&middot;</span>
          <button
            type="button"
            onClick={() => onNavigate('hero-section')}
            className="bg-transparent border-0 p-0 text-[#7b7f8a] hover:text-[#14161c] cursor-pointer text-[13.5px] font-sans-tight transition-colors"
          >
            Top
          </button>
        </div>
      </footer>
    </section>
  );
}
