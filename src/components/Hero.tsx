import { ArrowUpRight, ArrowDown } from 'lucide-react';
import {
  CornerTopLeft,
  CornerTopRight,
  CornerBottomLeft,
  CornerBottomRight,
  CheckerboardSvg,
  WireframeGlobeSvg,
} from './Svgs';

interface HeroProps {
  onContactClick: () => void;
  onExploreClick: () => void;
}

export function Hero({ onContactClick, onExploreClick }: HeroProps) {
  return (
    <div
      id="hero-section"
      className="relative z-10 flex-1 flex flex-col justify-between w-full pointer-events-none"
      style={{
        paddingInline: 'var(--pad-x)',
        paddingTop: 'calc(var(--header-height, 4rem) + clamp(1rem, 2.5vh, 2rem))',
        paddingBottom: 'clamp(1.5rem, 3vh, 3rem)',
      }}
    >
      {/* Top/Center Main Row */}
      <div className="flex-1 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 sm:gap-10 w-full">
        {/* Left Headline & Action Block */}
        <div
          id="hero-headline-block"
          className="flex flex-col items-start select-none pointer-events-auto max-w-3xl w-full"
        >
          {/* Top-Left Corner Bracket */}
          <div className="mb-1 text-black">
            <CornerTopLeft
              style={{
                width: 'var(--corner)',
                height: 'var(--corner)',
              }}
            />
          </div>

          {/* Headline */}
          <h1
            id="hero-headline"
            className="font-orbitron font-extrabold text-black uppercase tracking-[0.02em] sm:tracking-[0.06em] leading-[1.08] flex flex-col w-full break-words"
            style={{ fontSize: 'var(--headline)' }}
          >
            <span className="block">FUTURE</span>
            <span className="block">FORWARD</span>
            <span className="inline-flex items-center flex-wrap sm:flex-nowrap gap-2 sm:gap-3.5 max-w-full">
              <span className="shrink min-w-0">AUTOMATION</span>
              <span
                className="inline-block text-black shrink-0"
                style={{
                  width: 'var(--checker-w)',
                  height: 'var(--checker-h)',
                }}
                aria-hidden="true"
              >
                <CheckerboardSvg className="w-full h-full block" />
              </span>
            </span>
          </h1>

          {/* Bottom-Left Corner Bracket */}
          <div className="mt-1 text-black">
            <CornerBottomLeft
              style={{
                width: 'var(--corner)',
                height: 'var(--corner)',
              }}
            />
          </div>

          {/* Brief Clean Subtext */}
          <p className="mt-3 sm:mt-5 text-zinc-700 font-jakarta text-xs sm:text-sm md:text-base max-w-full sm:max-w-lg leading-relaxed bg-white/85 backdrop-blur-md p-3 sm:p-4 rounded-sm border-l-2 border-black">
            NOIR builds self-operating business infrastructure. We merge <span className="text-black font-bold">n8n workflows</span>, <span className="text-black font-bold">high-converting AI ads</span>, and <span className="text-black font-bold">3D digital platforms</span> to scale operations silently.
          </p>

          {/* CTA Buttons */}
          <div className="mt-4 sm:mt-7 flex flex-wrap items-center gap-2.5 sm:gap-4 w-full">
            <button
              id="hero-initialize-btn"
              type="button"
              onClick={onContactClick}
              className="group font-jakarta font-semibold uppercase tracking-[0.16em] sm:tracking-[0.18em] text-black bg-white/95 backdrop-blur-xs border border-gray-400 rounded-md inline-flex items-center cursor-pointer transition-all duration-300 hover:bg-black hover:text-white hover:border-black active:scale-[0.98] shadow-xs"
              style={{
                fontSize: 'var(--body)',
                paddingInline: 'var(--btn-px)',
                paddingBlock: 'var(--btn-py)',
                gap: 'var(--btn-gap)',
                minHeight: '42px',
              }}
            >
              <span>INITIALIZE</span>
              <ArrowUpRight
                strokeWidth={1.75}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                style={{ width: 'var(--icon)', height: 'var(--icon)' }}
              />
            </button>

            <button
              type="button"
              onClick={onExploreClick}
              className="font-jakarta font-semibold uppercase tracking-[0.16em] sm:tracking-[0.18em] text-zinc-700 hover:text-black bg-white/60 sm:bg-transparent backdrop-blur-xs border border-black/10 sm:border-transparent rounded-md inline-flex items-center cursor-pointer transition-colors active:scale-[0.98]"
              style={{
                fontSize: 'var(--body)',
                paddingInline: 'var(--btn-px)',
                paddingBlock: 'var(--btn-py)',
                gap: 'var(--btn-gap)',
                minHeight: '42px',
              }}
            >
              <span>SYSTEMS</span>
              <ArrowDown className="w-3.5 h-3.5 animate-bounce ml-1" />
            </button>
          </div>
        </div>

        {/* Right Lower Feature Block */}
        <div
          id="hero-feature-block"
          className="self-stretch sm:self-start lg:self-end mt-2 lg:mt-0 relative select-none pointer-events-auto bg-white/85 backdrop-blur-md border border-black/10 rounded-sm w-full sm:w-auto max-w-full"
          style={{
            padding: 'var(--feature-pad)',
          }}
        >
          {/* Four absolute corner bracket SVGs */}
          <div className="absolute top-0 left-0 text-black">
            <CornerTopLeft
              style={{
                width: 'var(--corner)',
                height: 'var(--corner)',
              }}
            />
          </div>
          <div className="absolute top-0 right-0 text-black">
            <CornerTopRight
              style={{
                width: 'var(--corner)',
                height: 'var(--corner)',
              }}
            />
          </div>
          <div className="absolute bottom-0 left-0 text-black">
            <CornerBottomLeft
              style={{
                width: 'var(--corner)',
                height: 'var(--corner)',
              }}
            />
          </div>
          <div className="absolute bottom-0 right-0 text-black">
            <CornerBottomRight
              style={{
                width: 'var(--corner)',
                height: 'var(--corner)',
              }}
            />
          </div>

          {/* Box Content: Wireframe Globe + Tagline */}
          <div className="flex flex-col items-start gap-2 sm:gap-3">
            <div className="text-black">
              <WireframeGlobeSvg
                style={{
                  width: 'var(--globe)',
                  height: 'var(--globe)',
                }}
              />
            </div>
            <div
              className="font-jakarta font-semibold uppercase tracking-[0.12em] sm:tracking-[0.18em] text-black leading-snug flex flex-col"
              style={{ fontSize: 'var(--body)' }}
            >
              <span>AUTONOMOUS SYSTEMS.</span>
              <span>BUILT FOR TOMORROW.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / Desktop Subtle Series Indicator */}
      <div
        id="mobile-series-indicator"
        className="mt-4 sm:mt-8 self-start select-none pointer-events-auto flex items-center gap-3"
      >
        <span className="font-jakarta uppercase text-[0.62rem] sm:text-[0.68rem] font-bold tracking-widest text-gray-500 border-b border-gray-300 pb-0.5">
          SERIES 2026 / NOIR AUTOMATION ARCHIVE
        </span>
      </div>
    </div>
  );
}

