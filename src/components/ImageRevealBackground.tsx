import { useEffect, useRef, useState } from 'react';
import { BG_IMAGE_1, BG_IMAGE_2 } from '../data';

export function ImageRevealBackground() {
  const revealLayerRef = useRef<HTMLDivElement>(null);
  const patternRef = useRef<SVGPatternElement>(null);
  const mouseRef = useRef<{ x: number; y: number }>({ x: -9999, y: -9999 });
  const smoothRef = useRef<{ x: number; y: number }>({ x: -9999, y: -9999 });
  const offsetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const [gridCellSize, setGridCellSize] = useState(48);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Initial center position
    const initialX = window.innerWidth / 2;
    const initialY = window.innerHeight / 2;
    mouseRef.current = { x: initialX, y: initialY };
    smoothRef.current = { x: initialX, y: initialY };

    const updateCellSize = () => {
      const cell = Math.round(
        Math.min(64, Math.max(36, window.innerWidth * 0.028))
      );
      setGridCellSize(cell);
    };

    updateCellSize();

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouseRef.current = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
        };
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchstart', handleTouchMove, { passive: true });
    window.addEventListener('resize', updateCellSize);

    let animationFrameId: number;

    const render = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;

      // Smooth cursor interpolation
      smoothRef.current.x += (mouseRef.current.x - smoothRef.current.x) * 0.1;
      smoothRef.current.y += (mouseRef.current.y - smoothRef.current.y) * 0.1;

      const cx = smoothRef.current.x;
      const cy = smoothRef.current.y;

      // Spotlight — GPU-accelerated CSS radial-gradient mask
      const radius = Math.round(Math.min(420, Math.max(160, width * 0.16)));
      const r0 = Math.round(radius * 0.4);
      const r1 = Math.round(radius * 0.75);
      const r2 = radius;

      if (revealLayerRef.current) {
        const mask = `radial-gradient(circle at ${cx.toFixed(1)}px ${cy.toFixed(1)}px,
          black 0px,
          black ${r0}px,
          rgba(0,0,0,0.75) ${r1}px,
          transparent ${r2}px)`;
        revealLayerRef.current.style.maskImage = mask;
        revealLayerRef.current.style.webkitMaskImage = mask;
      }

      // Parallax grid offset
      const normX = cx / (width || 1) - 0.5;
      const normY = cy / (height || 1) - 0.5;
      offsetRef.current.x += (normX * 16 - offsetRef.current.x) * 0.06;
      offsetRef.current.y += (normY * 16 - offsetRef.current.y) * 0.06;

      if (patternRef.current) {
        patternRef.current.setAttribute('x', offsetRef.current.x.toFixed(2));
        patternRef.current.setAttribute('y', offsetRef.current.y.toFixed(2));
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchstart', handleTouchMove);
      window.removeEventListener('resize', updateCellSize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      id="image-reveal-bg-container"
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none"
    >
      {/* 1. Base Layer (Image 1) */}
      <div
        id="bg-base-layer"
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${BG_IMAGE_1})`,
          backgroundPosition: 'center center',
        }}
      />

      {/* 2. Reveal Layer (Image 2 — revealed by spotlight mask on cursor) */}
      <div
        ref={revealLayerRef}
        id="bg-reveal-layer"
        className="absolute inset-0 bg-cover bg-no-repeat"
        style={{
          backgroundImage: `url(${BG_IMAGE_2})`,
          backgroundPosition: 'center calc(50% + 10px)',
        }}
      />

      {/* 3. Subtle SVG Grid Overlay */}
      <svg
        id="bg-grid-overlay"
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ opacity: 0.1 }}
      >
        <defs>
          <pattern
            ref={patternRef}
            id="futuristic-grid-pattern"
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
        <rect width="100%" height="100%" fill="url(#futuristic-grid-pattern)" />
      </svg>
    </div>
  );
}
