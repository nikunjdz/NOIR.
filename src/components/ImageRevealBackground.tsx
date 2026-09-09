import { useEffect, useRef, useState } from 'react';
import { BG_IMAGE_1, BG_IMAGE_2 } from '../data';

export function ImageRevealBackground() {
  const revealLayerRef = useRef<HTMLDivElement>(null);
  const patternRef     = useRef<SVGPatternElement>(null);
  const mouseRef       = useRef<{ x: number; y: number }>({ x: -9999, y: -9999 });
  const smoothRef      = useRef<{ x: number; y: number }>({ x: -9999, y: -9999 });
  const offsetRef      = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const [gridCellSize, setGridCellSize] = useState(48);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Initial centre position
    const init = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    mouseRef.current  = { ...init };
    smoothRef.current = { ...init };

    const updateCellSize = () => {
      setGridCellSize(Math.round(Math.min(64, Math.max(36, window.innerWidth * 0.028))));
    };
    updateCellSize();

    const handleMouseMove  = (e: MouseEvent) => { mouseRef.current = { x: e.clientX, y: e.clientY }; };
    const handleTouchMove  = (e: TouchEvent)  => {
      if (e.touches.length > 0) mouseRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };

    window.addEventListener('mousemove',  handleMouseMove,  { passive: true });
    window.addEventListener('touchmove',  handleTouchMove,  { passive: true });
    window.addEventListener('touchstart', handleTouchMove,  { passive: true });
    window.addEventListener('resize',     updateCellSize);

    let rafId: number;

    const render = () => {
      const { innerWidth: w, innerHeight: h } = window;

      // ── Smooth cursor: ease factor 0.1 ─────────────────────────
      smoothRef.current.x += (mouseRef.current.x - smoothRef.current.x) * 0.1;
      smoothRef.current.y += (mouseRef.current.y - smoothRef.current.y) * 0.1;

      const cx = smoothRef.current.x;
      const cy = smoothRef.current.y;

      // ── Spotlight radius (fluid) ────────────────────────────────
      const radius = Math.round(Math.min(420, Math.max(160, w * 0.16)));
      const r0 = radius * 0.40;   // 40 %
      const r1 = radius * 0.60;   // 60 %
      const r2 = radius * 0.75;   // 75 %
      const r3 = radius * 0.88;   // 88 %

      // ── CSS radial-gradient mask (GPU-accelerated, matches exact
      //    canvas gradient stops from spec) ────────────────────────
      if (revealLayerRef.current) {
        const mask =
          `radial-gradient(circle at ${cx.toFixed(1)}px ${cy.toFixed(1)}px,` +
          ` white 0px,` +
          ` white ${r0.toFixed(1)}px,` +
          ` rgba(255,255,255,0.75) ${r1.toFixed(1)}px,` +
          ` rgba(255,255,255,0.4) ${r2.toFixed(1)}px,` +
          ` rgba(255,255,255,0.12) ${r3.toFixed(1)}px,` +
          ` transparent ${radius}px)`;
        revealLayerRef.current.style.maskImage           = mask;
        revealLayerRef.current.style.webkitMaskImage     = mask;
        revealLayerRef.current.style.maskSize            = '100% 100%';
        (revealLayerRef.current.style as any).webkitMaskSize = '100% 100%';
      }

      // ── Parallax grid offset: ease factor 0.06 ─────────────────
      const normX = cx / (w || 1) - 0.5;
      const normY = cy / (h || 1) - 0.5;
      offsetRef.current.x += (normX * 16 - offsetRef.current.x) * 0.06;
      offsetRef.current.y += (normY * 16 - offsetRef.current.y) * 0.06;

      if (patternRef.current) {
        patternRef.current.setAttribute('x', offsetRef.current.x.toFixed(2));
        patternRef.current.setAttribute('y', offsetRef.current.y.toFixed(2));
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove',  handleMouseMove);
      window.removeEventListener('touchmove',  handleTouchMove);
      window.removeEventListener('touchstart', handleTouchMove);
      window.removeEventListener('resize',     updateCellSize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    // Desktop only — fixed full-viewport background
    <div
      id="image-reveal-bg"
      className="hidden lg:block fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
    >
      {/* 1. Base layer — BG_IMAGE_1 full-bleed */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:    `url(${BG_IMAGE_1})`,
          backgroundSize:     'cover',
          backgroundPosition: 'center',
          backgroundRepeat:   'no-repeat',
        }}
      />

      {/* 2. Reveal layer — BG_IMAGE_2 clipped by spotlight mask */}
      <div
        ref={revealLayerRef}
        className="absolute inset-0"
        style={{
          backgroundImage:    `url(${BG_IMAGE_2})`,
          backgroundSize:     'cover',
          backgroundPosition: 'center',
          backgroundRepeat:   'no-repeat',
        }}
      />

      {/* 3. Subtle SVG grid overlay — opacity 0.10 */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ opacity: 0.10 }}
      >
        <defs>
          <pattern
            ref={patternRef}
            id="lgpsm-grid-pattern"
            width={gridCellSize}
            height={gridCellSize}
            patternUnits="userSpaceOnUse"
          >
            <path
              d={`M ${gridCellSize} 0 L 0 0 0 ${gridCellSize}`}
              fill="none"
              stroke="#64748b"
              strokeWidth="0.6"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#lgpsm-grid-pattern)" />
      </svg>
    </div>
  );
}
