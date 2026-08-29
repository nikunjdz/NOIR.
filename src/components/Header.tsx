import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

interface HeaderProps {
  onContactClick: () => void;
}

export function Header({ onContactClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
      className="fixed top-0 left-0 right-0 z-50 w-full flex items-center justify-between pointer-events-auto bg-white/85 backdrop-blur-xl border-b border-black/5"
      style={{
        paddingInline: 'var(--pad-x)',
        paddingTop: 'clamp(0.85rem, 1.8vh, 1.3rem)',
        paddingBottom: 'clamp(0.85rem, 1.8vh, 1.3rem)',
      }}
    >
      {/* Brand Logo */}
      <div className="flex items-center gap-4">
        <button
          id="header-logo-btn"
          type="button"
          onClick={scrollToTop}
          className="font-orbitron font-black text-black tracking-[0.2em] flex items-center hover:opacity-75 transition-opacity cursor-pointer text-left bg-transparent border-0 p-0 select-none"
          style={{ fontSize: 'var(--logo)' }}
          aria-label="NOIR AI Automation Agency"
        >
          <span>NOIR</span>
          <span
            className="-mt-1 ml-0.5 font-mono text-black font-bold"
            style={{ fontSize: 'var(--logo-deg)' }}
          >
            ˚
          </span>
        </button>

        <span className="hidden sm:inline-block font-mono text-[0.65rem] uppercase tracking-widest text-zinc-400 border-l border-zinc-200 pl-3">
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
          letterSpacing: '0.2em',
        }}
        aria-label="Main Navigation"
      >
        <button
          type="button"
          onClick={() => scrollTo('scroll-video-engine')}
          className="cursor-pointer transition-opacity hover:opacity-50 text-black uppercase tracking-[0.2em] bg-transparent border-0 p-0 font-jakarta text-xs font-semibold"
        >
          SYSTEMS
        </button>

        <button
          type="button"
          onClick={() => scrollTo('capabilities-section')}
          className="cursor-pointer transition-opacity hover:opacity-50 text-black uppercase tracking-[0.2em] bg-transparent border-0 p-0 font-jakarta text-xs font-semibold"
        >
          CAPABILITIES
        </button>

        <button
          type="button"
          onClick={() => scrollTo('red-manifesto-section')}
          className="cursor-pointer transition-opacity hover:opacity-50 text-black uppercase tracking-[0.2em] bg-transparent border-0 p-0 font-jakarta text-xs font-semibold"
        >
          MANIFESTO
        </button>
      </nav>

      {/* Action CTA & Mobile Hamburger */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onContactClick}
          className="group font-jakarta font-semibold uppercase tracking-[0.18em] text-white bg-black hover:bg-zinc-800 rounded-md inline-flex items-center cursor-pointer transition-all duration-300 px-4 py-2 text-xs shadow-xs"
        >
          <span>INITIALIZE</span>
          <ArrowUpRight
            strokeWidth={2}
            className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </button>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded md:hidden hover:bg-black/5 text-black transition-colors cursor-pointer"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer Dropdown */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white/95 backdrop-blur-2xl border-b border-black/10 p-6 flex flex-col gap-4 md:hidden shadow-xl animate-in slide-in-from-top-2 duration-200">
          <button
            type="button"
            onClick={() => scrollTo('scroll-video-engine')}
            className="text-left font-orbitron font-bold text-sm text-black uppercase tracking-wider py-2 border-b border-black/5"
          >
            01 // SYSTEMS
          </button>
          <button
            type="button"
            onClick={() => scrollTo('capabilities-section')}
            className="text-left font-orbitron font-bold text-sm text-black uppercase tracking-wider py-2 border-b border-black/5"
          >
            02 // CAPABILITIES
          </button>
          <button
            type="button"
            onClick={() => scrollTo('red-manifesto-section')}
            className="text-left font-orbitron font-bold text-sm text-black uppercase tracking-wider py-2 border-b border-black/5"
          >
            03 // MANIFESTO
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onContactClick();
            }}
            className="w-full mt-2 py-3 bg-black text-white font-jakarta font-bold text-xs uppercase tracking-widest rounded-sm text-center"
          >
            INITIALIZE SYSTEM
          </button>
        </div>
      )}
    </header>
  );
}
