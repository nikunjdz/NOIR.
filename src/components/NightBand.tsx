import { useEffect, useRef, useState } from 'react';
import { SkyTearCanvas } from './SkyTearCanvas';
import type { LegalDocType } from './LegalModal';

interface NightBandProps {
  onContactClick: () => void;
  onNavigate: (id: string) => void;
  onOpenLegal: (doc: Exclude<LegalDocType, null>) => void;
}

export function NightBand({ onContactClick, onNavigate, onOpenLegal }: NightBandProps) {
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
      <div className="relative w-full bg-[#0c1b2e] overflow-hidden min-h-[460px] sm:min-h-[440px] lg:min-h-[480px] flex flex-col justify-between">
        <SkyTearCanvas mode="night" className="absolute inset-0 w-full h-full" />

        {/* Subtle scrim so white text stays readable over both cloud & night sides */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5] bg-gradient-to-b from-black/35 via-black/20 to-black/55"
        />

        {/* Overlay content in white */}
        <div className="pointer-events-none relative z-10 px-4 py-8 sm:px-8 sm:py-10 lg:px-14 lg:py-12 flex-1 flex flex-col justify-between gap-8 min-w-0">
          {/* Top-left serif headline + founder paragraph */}
          <div className="max-w-[660px] w-full min-w-0">
            <h2
              className="font-serif-editorial text-white m-0 drop-shadow-[0_2px_14px_rgba(0,0,0,0.45)] break-words"
              style={{
                fontSize: 'clamp(28px, 4.2vw, 60px)',
                lineHeight: 1.02,
                letterSpacing: '-0.04em',
              }}
            >
              <span className="line-mask">
                <span className={`line-mask-inner ${visible ? 'is-visible' : ''}`}>
                  Built by Nikunj.
                </span>
              </span>
              <span className="line-mask">
                <span
                  className={`line-mask-inner ${visible ? 'is-visible' : ''}`}
                  style={{ transitionDelay: '90ms' }}
                >
                  Focused on useful automation.
                </span>
              </span>
            </h2>

            <p className="mt-4 mb-0 font-sans-tight text-white/95 text-[14.5px] sm:text-[15.5px] leading-[1.5] drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]">
              I’m Nikunj Tanwar, the founder and builder behind Noir, based in Udaipur,
              India. I work directly with businesses to identify repetitive tasks, build
              a focused workflow and explain how it works. My approach is to start
              small, test honestly and expand only when the first workflow is useful.
            </p>
          </div>

          {/* Bottom row: Final CTA prompt + Discuss my workflow button */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pt-4 border-t border-white/20">
            <div className="max-w-[540px]">
              <p className="font-sans-tight font-medium text-white text-[15px] sm:text-[16px] leading-[1.4] m-0 drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]">
                What repetitive task would you like to stop doing manually?
              </p>
              <p className="mt-1.5 mb-0 font-sans-tight text-white/90 text-[13.5px] sm:text-[14.5px] leading-[1.45] drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]">
                Tell me where it starts, which tools you use and what should happen next.
                I’ll review whether a focused automation is a sensible fit.
              </p>
            </div>

            <button
              type="button"
              onClick={onContactClick}
              className="pointer-events-auto self-start md:self-auto h-[48px] px-7 bg-white hover:bg-[#2b8bf2] text-[#14161c] hover:text-white font-sans-tight font-medium text-[15px] tracking-[-0.01em] border-0 cursor-pointer transition-colors duration-200 shrink-0"
            >
              Discuss my workflow
            </button>
          </div>
        </div>
      </div>

      {/* Footer row */}
      <footer
        id="noir-footer"
        className="w-full px-4 sm:px-8 lg:px-14 pt-6 pb-3 flex flex-col md:flex-row items-center justify-between gap-3 text-[13.5px] text-[#7b7f8a] font-sans-tight"
      >
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-2.5 gap-y-1">
          <span>&copy; {new Date().getFullYear()} Noir</span>
          <span>&middot;</span>
          <span>Built by Nikunj Tanwar &middot; Udaipur, India</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate('how-it-works-section')}
            className="bg-transparent border-0 p-0 text-[#7b7f8a] hover:text-[#14161c] cursor-pointer text-[13.5px] font-sans-tight transition-colors"
          >
            How it works
          </button>
          <span>&middot;</span>
          <button
            type="button"
            onClick={() => onNavigate('proven-section')}
            className="bg-transparent border-0 p-0 text-[#7b7f8a] hover:text-[#14161c] cursor-pointer text-[13.5px] font-sans-tight transition-colors"
          >
            Demos
          </button>
          <span>&middot;</span>
          <button
            type="button"
            onClick={() => onOpenLegal('privacy')}
            className="bg-transparent border-0 p-0 text-[#7b7f8a] hover:text-[#14161c] cursor-pointer text-[13.5px] font-sans-tight transition-colors"
          >
            Privacy
          </button>
          <span>&middot;</span>
          <button
            type="button"
            onClick={() => onOpenLegal('terms')}
            className="bg-transparent border-0 p-0 text-[#7b7f8a] hover:text-[#14161c] cursor-pointer text-[13.5px] font-sans-tight transition-colors"
          >
            Service terms
          </button>
          <span>&middot;</span>
          <button
            type="button"
            onClick={() => onNavigate('hero-section')}
            className="bg-transparent border-0 p-0 text-[#7b7f8a] hover:text-[#14161c] cursor-pointer text-[13.5px] font-sans-tight transition-colors"
          >
            Back to top
          </button>
        </div>
      </footer>
    </section>
  );
}
