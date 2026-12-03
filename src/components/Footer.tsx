import { ArrowUp, ShieldCheck } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    const lenis = (window as any).__lenis;
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.4, easing: (t: number) => 1 - Math.pow(1 - t, 4) });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer
      id="noir-footer"
      className="relative z-20 w-full bg-[#050507] text-[#f4f4f6] py-12 px-6 sm:px-12 border-t border-white/10"
      style={{
        paddingInline: 'var(--pad-x)',
      }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Left: Brand & Status */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="flex items-center gap-3">
            <span className="font-inter font-semibold text-xl text-[#f4f4f6] tracking-tight">
              NOIR˚
            </span>
            <span className="font-mono text-[0.65rem] px-2.5 py-0.5 rounded-full bg-[#36d67e]/10 border border-[#36d67e]/35 text-[#36d67e]">
              ALL SYSTEMS ONLINE
            </span>
          </div>
          <p className="font-inter text-xs text-white/50 text-center md:text-left">
            Autonomous n8n workflows, programmatic AI ads & 3D digital architecture.
          </p>
        </div>

        {/* Center: System Architecture Tags */}
        <div className="flex flex-wrap items-center justify-center gap-4 font-mono text-xs text-white/38">
          <span>N8N AUTOMATIONS</span>
          <span>&bull;</span>
          <span>AI AD CREATIVES</span>
          <span>&bull;</span>
          <span>3D WEB PLATFORMS</span>
        </div>

        {/* Right: Back to Top */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={scrollToTop}
            className="group flex items-center gap-2 font-mono text-xs text-white/60 hover:text-[#b9abff] bg-[#17171b]/80 hover:bg-[#1e1e24] px-3.5 py-2 rounded-[6px] border border-white/12 transition-colors cursor-pointer"
          >
            <span>TOP</span>
            <ArrowUp className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 font-mono text-[0.7rem] text-white/34">
        <div>&copy; {new Date().getFullYear()} NOIR SYSTEMS. ALL RIGHTS RESERVED.</div>
        <div className="flex items-center gap-2 text-white/50">
          <ShieldCheck className="w-3.5 h-3.5 text-[#36d67e]" />
          <span>ENTERPRISE 256-BIT ENCRYPTION</span>
        </div>
      </div>
    </footer>
  );
}
