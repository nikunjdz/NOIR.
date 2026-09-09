import { ArrowUpRight } from 'lucide-react';
import {
  CornerTopLeft,
  CornerTopRight,
  CornerBottomLeft,
  CornerBottomRight,
  CheckerboardSvg,
  WireframeGlobeSvg,
} from './Svgs';

interface HeroProps {
  onShopClick: () => void;
}

export function Hero({ onShopClick }: HeroProps) {
  return (
    <div
      id="lgpsm-hero"
      className="relative z-10 flex-1 flex flex-col lg:flex-row items-start lg:items-center justify-between w-full gap-8 lg:gap-10"
      style={{
        paddingInline: 'var(--pad-x)',
        paddingBlock:  'var(--main-py)',
      }}
    >
      {/* ── Left: Headline + CTA ──────────────────────────────────── */}
      <div className="flex flex-col items-start select-none max-w-2xl lg:max-w-3xl w-full">
        {/* Top-left corner bracket */}
        <div className="mb-1 text-black">
          <CornerTopLeft style={{ width: 'var(--corner)', height: 'var(--corner)' }} />
        </div>

        {/* Main headline — Orbitron extrabold */}
        <h1
          className="font-orbitron font-extrabold text-black uppercase tracking-[0.08em] leading-[1.05] flex flex-col w-full"
          style={{ fontSize: 'var(--headline)' }}
        >
          <span className="block">FUTURE</span>
          <span className="block">FORWARD</span>
          {/* Third line: FASHION + checkerboard inline */}
          <span className="inline-flex items-end flex-wrap gap-2 lg:gap-3 max-w-full">
            <span className="shrink min-w-0">FASHION</span>
            <span
              className="inline-block text-black shrink-0 translate-y-[2px]"
              style={{ width: 'var(--checker-w)', height: 'var(--checker-h)' }}
              aria-hidden="true"
            >
              <CheckerboardSvg className="w-full h-full block" />
            </span>
          </span>
        </h1>

        {/* Bottom-left corner bracket */}
        <div className="mt-1 text-black">
          <CornerBottomLeft style={{ width: 'var(--corner)', height: 'var(--corner)' }} />
        </div>

        {/* CTA button */}
        <button
          id="hero-shop-now-btn"
          type="button"
          onClick={onShopClick}
          className="
            group mt-6 lg:mt-8 font-jakarta font-medium uppercase tracking-[0.18em] text-black
            border border-gray-400 rounded-md inline-flex items-center cursor-pointer
            hover:bg-black hover:text-white hover:border-black
            transition-all duration-300 active:scale-[0.98]
          "
          style={{
            fontSize:      'var(--body)',
            paddingInline: 'var(--btn-px)',
            paddingBlock:  'var(--btn-py)',
            gap:           'var(--btn-gap)',
          }}
        >
          <span>SHOP NOW</span>
          <ArrowUpRight
            strokeWidth={1.5}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            style={{ width: 'var(--icon)', height: 'var(--icon)' }}
          />
        </button>
      </div>

      {/* ── Right: Feature block — wireframe globe + tagline ──────── */}
      <div
        id="hero-feature-block"
        className="relative self-start lg:self-end select-none mt-2 lg:mt-0"
        style={{
          minWidth: 'var(--feature-min)',
          padding:  'var(--feature-pad)',
        }}
      >
        {/* Four corner bracket SVGs — no filled background */}
        <div className="absolute top-0 left-0 text-black">
          <CornerTopLeft    style={{ width: 'var(--corner)', height: 'var(--corner)' }} />
        </div>
        <div className="absolute top-0 right-0 text-black">
          <CornerTopRight   style={{ width: 'var(--corner)', height: 'var(--corner)' }} />
        </div>
        <div className="absolute bottom-0 left-0 text-black">
          <CornerBottomLeft style={{ width: 'var(--corner)', height: 'var(--corner)' }} />
        </div>
        <div className="absolute bottom-0 right-0 text-black">
          <CornerBottomRight style={{ width: 'var(--corner)', height: 'var(--corner)' }} />
        </div>

        {/* Globe + tagline */}
        <div className="flex flex-col items-start gap-3">
          <div className="text-black">
            <WireframeGlobeSvg
              style={{ width: 'var(--globe)', height: 'var(--globe)' }}
            />
          </div>
          <div
            className="font-jakarta font-semibold uppercase tracking-[0.18em] text-black leading-snug flex flex-col"
            style={{ fontSize: 'var(--body)' }}
          >
            <span>BEYOND TRENDS.</span>
            <span>BUILT FOR TOMORROW.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
