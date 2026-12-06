import { useId } from 'react';

interface TornPriceTagProps {
  price: string;
  size?: 'lg' | 'sm';
  className?: string;
}

/**
 * Ripped burgundy-red paper strip with cream torn fibre edges and a curled
 * paper roll on the right edge, matching the Sky Tear torn-paper aesthetic.
 */
export function TornPriceTag({
  price,
  size = 'lg',
  className = '',
}: TornPriceTagProps) {
  const uid = useId().replace(/:/g, '');
  const isLg = size === 'lg';

  return (
    <span
      className={`relative inline-flex items-center justify-center align-middle select-none shrink-0 ${
        isLg
          ? 'px-3.5 pr-6 py-1.5 sm:px-4 sm:pr-7 sm:py-2 w-[156px] sm:w-[178px] xl:w-[214px]'
          : 'px-2.5 pr-4 py-0.5 min-w-[84px]'
      } ${className}`}
      style={{
        filter: isLg
          ? 'drop-shadow(0 6px 12px rgba(20, 22, 28, 0.22))'
          : 'drop-shadow(0 2px 5px rgba(20, 22, 28, 0.18))',
      }}
    >
      {/* Torn Crimson Paper Strip + Cream Backing + Right Curled Paper Roll */}
      <svg
        viewBox="0 0 240 76"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
      >
        <defs>
          <linearGradient id={`paper-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6c1123" />
            <stop offset="55%" stopColor="#7c162b" />
            <stop offset="100%" stopColor="#580c1b" />
          </linearGradient>
          <linearGradient id={`curl-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#350610" />
            <stop offset="28%" stopColor="#681022" />
            <stop offset="58%" stopColor="#942038" />
            <stop offset="84%" stopColor="#5c0d1d" />
            <stop offset="100%" stopColor="#390711" />
          </linearGradient>
        </defs>

        {/* Cream ragged paper fibre backing peeking behind top & bottom tears */}
        <path
          d="M2,11 L11,7 L22,12 L34,5 L46,10 L59,4 L73,9 L86,5 L100,11 L114,4 L128,10 L142,5 L157,10 L171,4 L185,9 L196,6 L205,11 L205,65 L194,69 L181,64 L167,71 L153,65 L139,70 L125,65 L110,71 L96,65 L82,70 L68,64 L54,71 L40,65 L26,70 L13,65 L2,69 Z"
          fill="#efe7d6"
        />

        {/* Main deep burgundy torn paper strip */}
        <path
          d="M0,13 L9,10 L19,15 L31,8 L44,13 L57,7 L71,12 L84,8 L98,14 L112,7 L126,13 L140,8 L155,13 L169,7 L183,12 L195,9 L204,13 L204,63 L193,66 L180,61 L166,68 L152,62 L138,67 L124,62 L109,68 L95,62 L81,67 L67,61 L53,68 L39,62 L25,67 L12,62 L0,66 Z"
          fill={`url(#paper-${uid})`}
        />

        {/* Dark crease shadow right next to the curled roll */}
        <rect x="195" y="10" width="9" height="54" fill="rgba(18, 2, 6, 0.45)" />

        {/* Cream edge showing inside the curled paper cylinder */}
        <path
          d="M203,9 L211,4 L218,8 L226,5 L234,9 L238,14 L238,63 L233,69 L224,65 L216,71 L209,66 L203,69 Z"
          fill="#e7ddc8"
        />

        {/* Curled burgundy paper roll on the right side */}
        <path
          d="M203,12 L209,7 L217,11 L225,7 L232,12 L236,16 L236,61 L231,66 L223,62 L215,68 L208,63 L203,66 C200,52 200,26 203,12 Z"
          fill={`url(#curl-${uid})`}
        />
      </svg>

      {/* Price text centered cleanly inside the crimson strip */}
      <span
        key={price}
        className={`relative z-10 text-white font-sans-tight font-semibold tabular-nums leading-none tracking-[-0.02em] whitespace-nowrap drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)] ${
          isLg ? 'text-[0.74em]' : 'text-[0.95em]'
        }`}
      >
        {price}
      </span>
    </span>
  );
}
