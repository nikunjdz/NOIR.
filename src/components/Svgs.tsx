import React from 'react';

interface SvgProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
  style?: React.CSSProperties;
}

export function CornerTopLeft({ className = '', ...props }: SvgProps) {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
      {...props}
    >
      <path d="M0 11.5V0.5H11.5" />
    </svg>
  );
}

export function CornerTopRight({ className = '', ...props }: SvgProps) {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
      {...props}
    >
      <path d="M0.5 0.5H11.5V11.5" />
    </svg>
  );
}

export function CornerBottomLeft({ className = '', ...props }: SvgProps) {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
      {...props}
    >
      <path d="M0 0.5V11.5H11.5" />
    </svg>
  );
}

export function CornerBottomRight({ className = '', ...props }: SvgProps) {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
      {...props}
    >
      <path d="M0.5 11.5H11.5V0.5" />
    </svg>
  );
}

export function CheckerboardSvg({ className = '', ...props }: SvgProps) {
  // 4 rows of 3.8 x 3.8 black squares, even rows shifted by 2.25
  const size = 3.8;
  const colCount = 8;
  const rowSpacing = 4.3;
  const colSpacing = 4.5;

  const squares: { x: number; y: number }[] = [];

  for (let row = 0; row < 4; row++) {
    const shift = row % 2 === 1 ? 2.25 : 0;
    const y = 0.4 + row * rowSpacing;
    for (let col = 0; col < colCount; col++) {
      const x = shift + col * colSpacing;
      if (x + size <= 36.5) {
        squares.push({ x, y });
      }
    }
  }

  return (
    <svg
      viewBox="0 0 36 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      {squares.map((sq, i) => (
        <rect
          key={i}
          x={sq.x}
          y={sq.y}
          width={size}
          height={size}
          fill="currentColor"
        />
      ))}
    </svg>
  );
}

export function WireframeGlobeSvg({ className = '', ...props }: SvgProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      className={className}
      {...props}
    >
      {/* Outer circle r=28 */}
      <circle cx="32" cy="32" r="28" />
      {/* Equator */}
      <line x1="4" y1="32" x2="60" y2="32" />
      {/* Horizontal ellipses */}
      <ellipse cx="32" cy="32" rx="28" ry="14" />
      <ellipse cx="32" cy="32" rx="28" ry="22" />
      {/* Meridian line */}
      <line x1="32" y1="4" x2="32" y2="60" />
      {/* Vertical ellipses */}
      <ellipse cx="32" cy="32" rx="14" ry="28" />
      <ellipse cx="32" cy="32" rx="22" ry="28" />
    </svg>
  );
}
