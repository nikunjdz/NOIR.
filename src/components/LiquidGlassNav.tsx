import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';

interface LiquidGlassNavProps {
  onContactClick: () => void;
  onNavigate: (id: string) => void;
}

/**
 * Custom Stüssy-inspired hand-scrawled marker wordmark for NOIR˚
 * Uses subtle SVG turbulence displacement so edges have raw brush/ink texture.
 */
function NoirStussyLogo() {
  return (
    <svg
      width="92"
      height="32"
      viewBox="0 0 190 66"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-[24px] sm:h-[28px] w-auto block select-none"
      aria-label="NOIR"
    >
      <defs>
        <filter id="stussy-ink" x="-5%" y="-10%" width="110%" height="125%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.14"
            numOctaves="2"
            seed="7"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="2.1"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
      <g filter="url(#stussy-ink)" stroke="#ffffff" strokeLinecap="round" strokeLinejoin="round">
        {/* Raw slanted top cross-bar stroke like Stüssy signature */}
        <path
          d="M16 14 C 54 11, 108 11, 152 13"
          strokeWidth="4.2"
        />
        {/* N — tall energetic angled strokes with overshoot */}
        <path
          d="M12 50 L27 11 L36 46 L56 12"
          strokeWidth="6.2"
        />
        {/* O — tight hand-drawn tilted loop */}
        <path
          d="M78 24 C63 23, 56 36, 63 45 C70 53, 89 47, 92 34 C94 25, 84 22, 74 26"
          strokeWidth="5.8"
        />
        {/* I — angled slash stem + double ink dots */}
        <path
          d="M107 24 L100 47"
          strokeWidth="6"
        />
        <circle cx="109" cy="14" r="2.8" fill="#ffffff" stroke="none" />
        <circle cx="118" cy="13.5" r="2.4" fill="#ffffff" stroke="none" />
        {/* R — sweeping vertical + sharp loop + long trailing drop leg */}
        <path
          d="M127 22 L120 49 M125 25 C140 19, 153 23, 146 33 C141 39, 127 37, 124 36 C133 38, 145 45, 160 56"
          strokeWidth="5.8"
        />
        {/* Degree accent ˚ */}
        <circle cx="169" cy="18" r="4.2" strokeWidth="2.4" />
      </g>
    </svg>
  );
}

export function LiquidGlassNav({ onContactClick, onNavigate }: LiquidGlassNavProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);

  // Close menus on outside click or Escape
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const handleNav = (id: string) => {
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  // Liquid glass specular highlight tracking cursor X
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = pillRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
    el.style.setProperty('--glass-x', `${x.toFixed(1)}%`);
  };

  const navLinks = [
    { label: 'Overview', id: 'intro-section', hasDrop: false },
    { label: 'Systems', id: 'features-section', hasDrop: true },
    { label: 'Capabilities', id: 'capabilities-section', hasDrop: false },
    { label: 'Deployments', id: 'proven-section', isPill: true },
    { label: 'Manifesto', id: 'red-manifesto-section', hasDrop: false },
  ];

  return (
    <div
      ref={navRef}
      className="fixed top-3.5 sm:top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-20px)] sm:w-[calc(100%-32px)] max-w-[1120px] pointer-events-auto"
    >
      {/* Centered Liquid-Glass Pill (Cal.com style, airy transparent liquid glass) */}
      <div
        ref={pillRef}
        onPointerMove={handlePointerMove}
        className="relative flex items-center justify-between px-3.5 sm:px-5 h-[52px] sm:h-[58px] rounded-[18px] transition-all duration-300"
        style={
          {
            '--glass-x': '50%',
            background:
              'linear-gradient(180deg, rgba(16, 20, 28, 0.30) 0%, rgba(10, 13, 20, 0.38) 100%)',
            backdropFilter: 'blur(18px) saturate(190%)',
            WebkitBackdropFilter: 'blur(18px) saturate(190%)',
            border: '1px solid rgba(255, 255, 255, 0.28)',
            boxShadow:
              'inset 0 1px 0 rgba(255, 255, 255, 0.45), inset 0 -1px 0 rgba(255, 255, 255, 0.10), 0 14px 36px -10px rgba(0, 0, 0, 0.28)',
          } as React.CSSProperties
        }
      >
        {/* Subtle interactive liquid specular shimmer along the top glass edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[18px] opacity-75"
          style={{
            background:
              'radial-gradient(280px 44px at var(--glass-x) 0%, rgba(255, 255, 255, 0.28) 0%, transparent 75%)',
          }}
        />

        {/* Left: Stüssy-style NOIR logo */}
        <a
          href="#hero-section"
          onClick={(e) => {
            e.preventDefault();
            handleNav('hero-section');
          }}
          className="relative z-10 flex items-center shrink-0 hover:opacity-85 transition-opacity no-underline pr-2"
          aria-label="NOIR AI Automation Agency"
        >
          <NoirStussyLogo />
        </a>

        {/* Center: All options & Dropdown inside the liquid-glass bar */}
        <nav
          aria-label="Main Navigation"
          className="relative z-10 hidden min-[860px]:flex items-center justify-center gap-1 lg:gap-2"
        >
          {navLinks.map((item) => {
            if (item.hasDrop) {
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setDropdownOpen((v) => !v)}
                  aria-expanded={dropdownOpen}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[10px] font-sans-tight font-medium text-[13.5px] text-white/85 hover:text-white hover:bg-white/10 transition-colors cursor-pointer bg-transparent border-0"
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-white/60 transition-transform duration-200 ${
                      dropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              );
            }

            if (item.isPill) {
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className="px-3.5 py-1.5 rounded-[10px] font-sans-tight font-medium text-[13.5px] text-white/90 hover:text-white border border-white/20 hover:border-white/40 bg-white/[0.04] hover:bg-white/[0.1] transition-all cursor-pointer"
                >
                  {item.label}
                </button>
              );
            }

            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNav(item.id)}
                className="px-3 py-1.5 rounded-[10px] font-sans-tight font-medium text-[13.5px] text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer bg-transparent border-0"
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Light "Initialize" pill + Mobile Trigger */}
        <div className="relative z-10 flex items-center gap-2 shrink-0">
          <button
            id="hero-initialize-btn"
            type="button"
            onClick={() => {
              setDropdownOpen(false);
              setMobileMenuOpen(false);
              onContactClick();
            }}
            className="h-[34px] sm:h-[38px] px-4 sm:px-5 rounded-[11px] bg-[#f4f4f6] hover:bg-[#2b8bf2] text-[#14161c] hover:text-white font-sans-tight font-medium text-[13px] sm:text-[13.5px] tracking-[-0.01em] border-0 cursor-pointer transition-colors duration-200 inline-flex items-center gap-1.5 shadow-sm"
          >
            <span>Initialize</span>
          </button>

          {/* Mobile Menu Button inside the liquid-glass pill */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
            className="min-[860px]:hidden w-[34px] h-[34px] rounded-[10px] bg-white/10 hover:bg-white/20 text-white border border-white/15 flex items-center justify-center cursor-pointer transition-colors"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Centered Liquid-Glass Dropdown Menu (Desktop Systems dropdown or Mobile menu) */}
      {(dropdownOpen || mobileMenuOpen) && (
        <div
          className="mt-2.5 mx-auto w-full max-w-[540px] rounded-[18px] p-3 text-white shadow-2xl overflow-hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(16, 20, 28, 0.56) 0%, rgba(10, 13, 20, 0.68) 100%)',
            backdropFilter: 'blur(28px) saturate(190%)',
            WebkitBackdropFilter: 'blur(28px) saturate(190%)',
            border: '1px solid rgba(255, 255, 255, 0.24)',
            boxShadow:
              'inset 0 1px 0 rgba(255, 255, 255, 0.36), 0 24px 60px -12px rgba(0, 0, 0, 0.4)',
          }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {[
              {
                code: '01',
                title: 'Overview',
                sub: 'Future Forward Automation',
                id: 'intro-section',
              },
              {
                code: '02',
                title: 'Systems & Capabilities',
                sub: 'Voice AI, WhatsApp & 3D Web',
                id: 'features-section',
              },
              {
                code: '03',
                title: 'Proven Deployments',
                sub: 'Live Looms & Shipped Apps',
                id: 'proven-section',
              },
              {
                code: '04',
                title: 'Manifesto',
                sub: 'Eliminate Chaos • N.J.O',
                id: 'red-manifesto-section',
              },
            ].map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => handleNav(item.id)}
                className="text-left p-3 rounded-[12px] hover:bg-white/10 transition-colors cursor-pointer bg-transparent border border-transparent hover:border-white/12 group"
              >
                <div className="flex items-center justify-between">
                  <span className="font-sans-tight font-medium text-[14px] text-white group-hover:text-[#6cb4ff] transition-colors">
                    {item.code} · {item.title}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-white/40 group-hover:text-white transition-colors" />
                </div>
                <div className="font-sans-tight text-[12px] text-white/55 mt-0.5">
                  {item.sub}
                </div>
              </button>
            ))}
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between px-2">
            <span className="font-sans-tight text-[12px] text-white/50">
              NOIR Automation Architecture
            </span>
            <button
              type="button"
              onClick={() => {
                setDropdownOpen(false);
                setMobileMenuOpen(false);
                onContactClick();
              }}
              className="px-3.5 py-1.5 rounded-[10px] bg-[#2b8bf2] hover:bg-[#1f78dc] text-white font-sans-tight font-medium text-[12.5px] border-0 cursor-pointer transition-colors"
            >
              Initialize NOIR →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
