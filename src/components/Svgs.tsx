import React from 'react';

interface SvgProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
  style?: React.CSSProperties;
}

// ── L-shaped corner brackets ─────────────────────────────────────────────────
// Exact paths as specified: viewBox "0 0 12 12"

export function CornerTopLeft({ className = '', ...props }: SvgProps) {
  return (
    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} {...props}>
      <path d="M0 11.5V0.5H11.5" />
    </svg>
  );
}

export function CornerTopRight({ className = '', ...props }: SvgProps) {
  return (
    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} {...props}>
      <path d="M0.5 0.5H11.5V11.5" />
    </svg>
  );
}

export function CornerBottomLeft({ className = '', ...props }: SvgProps) {
  return (
    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} {...props}>
      <path d="M0 0.5V11.5H11.5" />
    </svg>
  );
}

export function CornerBottomRight({ className = '', ...props }: SvgProps) {
  return (
    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} {...props}>
      <path d="M0.5 11.5H11.5V0.5" />
    </svg>
  );
}

// ── Checkerboard grid SVG ─────────────────────────────────────────────────────
// viewBox "0 0 36 18" — 4 rows of 3.8×3.8 black squares; even rows shifted 2.25
export function CheckerboardSvg({ className = '', ...props }: SvgProps) {
  const size     = 3.8;
  const rowYs    = [0, 4.5, 9, 13.5];         // 4 rows, each 4.5px apart
  const baseXs   = [0, 3.8, 7.6, 11.4, 15.2, 19.0, 22.8, 26.6, 30.4]; // unshifted
  const shiftXs  = [2.25, 6.05, 9.85, 13.65, 17.45, 21.25, 25.05, 28.85]; // shifted by 2.25

  const squares: { x: number; y: number }[] = [];
  rowYs.forEach((y, ri) => {
    const xs = ri % 2 === 0 ? baseXs : shiftXs;
    xs.forEach((x) => squares.push({ x, y }));
  });

  return (
    <svg viewBox="0 0 36 18" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
      {squares.map((sq, i) => (
        <rect key={i} x={sq.x} y={sq.y} width={size} height={size} fill="currentColor" />
      ))}
    </svg>
  );
}

// ── Wireframe globe SVG ───────────────────────────────────────────────────────
// viewBox "0 0 64 64" — center (32, 32), r=28, stroke 1.2
export function WireframeGlobeSvg({ className = '', ...props }: SvgProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.2" className={className} {...props}>
      {/* Outer circle */}
      <circle cx="32" cy="32" r="28" />
      {/* Equator line */}
      <line x1="4" y1="32" x2="60" y2="32" />
      {/* Horizontal ellipses — latitude lines */}
      <ellipse cx="32" cy="22" rx="22" ry="7" />
      <ellipse cx="32" cy="42" rx="22" ry="7" />
      {/* Meridian line */}
      <line x1="32" y1="4" x2="32" y2="60" />
      {/* Vertical ellipses — longitude curves */}
      <ellipse cx="32" cy="32" rx="14" ry="28" />
      <ellipse cx="32" cy="32" rx="22" ry="28" />
    </svg>
  );
}
