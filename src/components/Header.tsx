import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

interface HeaderProps {
  onContactClick: () => void;
}

export function Header({ onContactClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const threshold = Math.max(240, window.innerHeight * 0.65);
      setScrolledPastHero(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if ((window as any).__lenis && el) {
      (window as any).__lenis.scrollTo(el, { offset: 0, duration: 1.2 });
    } else if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    if ((window as any).__lenis) {
      (window as any).__lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 w-full flex items-center justify-between bg-[#050507]/82 backdrop-blur-2xl border-b border-white/10 shadow-lg transition-all duration-300 ${
        scrolledPastHero
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 -translate-y-4 pointer-events-none'
      }`}
      style={{
        paddingInline: 'var(--pad-x)',
        height: 'var(--header-height, 4.25rem)',
      }}
      aria-hidden={!scrolledPastHero}
    >
      {/* Brand Logo */}
      <div className="flex items-center gap-3 sm:gap-4">
        <button
          id="header-logo-btn"
          type="button"
          onClick={scrollToTop}
          className="font-inter font-semibold text-[#f4f4f6] tracking-tight flex items-center gap-2.5 hover:opacity-80 transition-opacity cursor-pointer text-left bg-transparent border-0 p-0 select-none"
          style={{ fontSize: 'var(--logo)' }}
          aria-label="NOIR AI Automation Agency"
        >
          <span className="inline-flex items-center justify-center w-5 h-5 rounded-[4px] bg-gradient-to-br from-white/90 to-white/35 border border-white/25 relative overflow-hidden">
            <span className="w-[140%] h-[1.5px] bg-[#050507]/75 -rotate-45" />
          </span>
          <span>
            NOIR
            <span
              className="ml-0.5 font-mono text-white/75 font-bold"
              style={{ fontSize: 'var(--logo-deg)' }}
            >
              ˚
            </span>
          </span>
        </button>

        <span className="hidden sm:inline-block font-mono text-[0.65rem] uppercase tracking-widest text-white/38 border-l border-white/12 pl-3">
          AI AUTOMATIONS &bull; SCALE
        </span>
      </div>

      {/* Desktop Navigation */}
      <nav
        id="header-nav"
        className="hidden md:flex items-center select-none"
        style={{
          fontSize: 'var(--nav)',
          gap: 'var(--gap-nav)',
        }}
        aria-label="Main Navigation"
      >
        <button
          type="button"
          onClick={() => scrollTo('capabilities-section')}
          className="cursor-pointer transition-colors text-white/60 hover:text-white uppercase tracking-[0.18em] bg-transparent border-0 p-0 font-inter text-xs font-medium"
        >
          SYSTEMS
        </button>

        <button
          type="button"
          onClick={() => scrollTo('capabilities-section')}
          className="cursor-pointer transition-colors text-white/60 hover:text-white uppercase tracking-[0.18em] bg-transparent border-0 p-0 font-inter text-xs font-medium"
        >
          CAPABILITIES
        </button>

        <button
          type="button"
          onClick={() => scrollTo('red-manifesto-section')}
          className="cursor-pointer transition-colors text-white/60 hover:text-white uppercase tracking-[0.18em] bg-transparent border-0 p-0 font-inter text-xs font-medium"
        >
          MANIFESTO
        </button>
      </nav>

      {/* Action CTA & Mobile Hamburger */}
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={onContactClick}
          className="group font-inter font-medium tracking-[0.06em] text-[#050507] bg-[#f4f4f6] hover:bg-[#36d67e] rounded-[6px] inline-flex items-center cursor-pointer transition-colors duration-200 px-3.5 py-1.5 sm:px-4 sm:py-2 text-[0.72rem] sm:text-xs shadow-sm"
        >
          <span>INITIALIZE</span>
          <ArrowUpRight
            strokeWidth={2}
            className="w-3 h-3 sm:w-3.5 sm:h-3.5 ml-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </button>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-1.5 sm:p-2 rounded md:hidden hover:bg-white/10 text-white transition-colors cursor-pointer"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer Dropdown & Backdrop */}
      {mobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 top-[var(--header-height,3.5rem)] bg-black/70 backdrop-blur-sm md:hidden z-40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="absolute top-full left-0 right-0 bg-[#121216]/95 backdrop-blur-2xl border-b border-white/10 p-5 sm:p-6 flex flex-col gap-3 md:hidden shadow-2xl z-50">
            <button
              type="button"
              onClick={() => scrollTo('capabilities-section')}
              className="text-left font-inter font-medium text-xs sm:text-sm text-white/85 uppercase tracking-wider py-2.5 border-b border-white/10 hover:text-[#b9abff] transition-colors bg-transparent"
            >
              01 // SYSTEMS
            </button>
            <button
              type="button"
              onClick={() => scrollTo('capabilities-section')}
              className="text-left font-inter font-medium text-xs sm:text-sm text-white/85 uppercase tracking-wider py-2.5 border-b border-white/10 hover:text-[#b9abff] transition-colors bg-transparent"
            >
              02 // CAPABILITIES
            </button>
            <button
              type="button"
              onClick={() => scrollTo('red-manifesto-section')}
              className="text-left font-inter font-medium text-xs sm:text-sm text-white/85 uppercase tracking-wider py-2.5 border-b border-white/10 hover:text-[#b9abff] transition-colors bg-transparent"
            >
              03 // MANIFESTO
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onContactClick();
              }}
              className="w-full mt-2 py-3 bg-[#f4f4f6] hover:bg-[#36d67e] text-[#050507] font-inter font-semibold text-xs uppercase tracking-widest rounded-[6px] text-center transition-colors"
            >
              INITIALIZE SYSTEM
            </button>
          </div>
        </>
      )}
    </header>
  );
}
