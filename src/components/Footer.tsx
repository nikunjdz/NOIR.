import { ArrowUp, ShieldCheck, Terminal, Zap } from 'lucide-react';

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
      className="relative z-20 w-full bg-black text-white py-12 px-6 sm:px-12 border-t border-white/10"
      style={{
        paddingInline: 'var(--pad-x)',
      }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Left: Brand & Status */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="flex items-center gap-3">
            <span className="font-orbitron font-black text-xl text-white tracking-[0.2em]">
              NOIR˚
            </span>
            <span className="font-mono text-[0.65rem] px-2 py-0.5 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-400">
              ALL SYSTEMS ONLINE
            </span>
          </div>
          <p className="font-jakarta text-xs text-zinc-400 text-center md:text-left">
            Autonomous n8n workflows, programmatic AI ads & 3D digital architecture.
          </p>
        </div>

        {/* Center: System Architecture Tags */}
        <div className="flex flex-wrap items-center justify-center gap-4 font-mono text-xs text-zinc-500">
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
            className="group flex items-center gap-2 font-mono text-xs text-zinc-400 hover:text-white bg-white/5 hover:bg-white/10 px-3.5 py-2 rounded-sm border border-white/10 transition-colors cursor-pointer"
          >
            <span>TOP</span>
            <ArrowUp className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 font-mono text-[0.7rem] text-zinc-500">
        <div>&copy; {new Date().getFullYear()} NOIR SYSTEMS. ALL RIGHTS RESERVED.</div>
        <div className="flex items-center gap-2 text-zinc-400">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>ENTERPRISE 256-BIT ENCRYPTION</span>
        </div>
      </div>
    </footer>
  );
}
