import { useEffect, useRef } from 'react';
import { ArrowUpRight, CheckCircle2, Play, ExternalLink, PhoneCall, MessageSquare, Globe } from 'lucide-react';
import { PROVEN_PROJECTS } from '../data';
import {
  CornerTopLeft,
  CornerTopRight,
  CornerBottomLeft,
  CornerBottomRight,
} from './Svgs';

interface CapabilitiesSectionProps {
  onSelectService: () => void;
}

export function CapabilitiesSection({ onSelectService }: CapabilitiesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll-reveal: fade + slide-up each card when it enters the viewport
  useEffect(() => {
    const revealEls = sectionRef.current?.querySelectorAll<HTMLElement>('[data-reveal]');
    if (!revealEls || revealEls.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const delay = el.dataset.revealDelay ?? '0';
            el.style.transitionDelay = `${delay}ms`;
            el.classList.add('scroll-reveal-visible');
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const capabilities = [
    {
      id: 'voice-n8n',
      code: 'SYS-01',
      title: 'AI VOICE CALLING & N8N AUTOMATION',
      subtitle: 'Instant Lead Qualification & CRM Sync',
      description:
        'When a lead fills your form, our AI voice agent calls within 15 seconds, qualifies their budget and timeline, and syncs directly into your CRM.',
      metric: '< 15s Lead Follow-up',
      icon: <PhoneCall className="w-4 h-4 sm:w-5 sm:h-5 text-[#dcdce0]" />,
      features: [
        'Instant AI phone calls upon form submission',
        'Intelligent multi-branch qualification dialogues',
        'Direct calendar booking & CRM integration',
        'Self-healing n8n fallback error loops',
      ],
    },
    {
      id: 'whatsapp-gemini',
      code: 'SYS-02',
      title: 'WHATSAPP & GEMINI CHATBOTS',
      subtitle: '24/7 Autonomous Customer & Client Ops',
      description:
        'Intelligent conversational agents built on ManyChat, Gemini AI, and n8n. Handles customer support, follow-ups, appointment booking, and rehab tracking.',
      metric: 'Saved 25+ Hrs / Week',
      icon: <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 text-[#dcdce0]" />,
      features: [
        'Google Gemini-powered dynamic responses',
        'Automated appointment booking & reminders',
        'Client check-ins & progress tracking',
        'Multi-channel WhatsApp & Instagram dispatch',
      ],
    },
    {
      id: 'ai-ads-web',
      code: 'SYS-03',
      title: 'AI ADS & 3D WEB ARCHITECTURE',
      subtitle: 'High-Converting Digital Platforms',
      description:
        'We engineer high-ROAS AI video ad hooks, realistic UGC avatars, and ultra-fast 3D digital web funnels that captivate and convert high-ticket clients.',
      metric: '4.8x Average ROAS',
      icon: <Globe className="w-4 h-4 sm:w-5 sm:h-5 text-[#dcdce0]" />,
      features: [
        'Generative AI video hooks & UGC creative testing',
        'Sub-100ms loading 3D WebGL experiences',
        'Custom AI model / RAG knowledgebase integration',
        'Programmatic ad scaling across Meta & Google',
      ],
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="capabilities-section"
      className="relative z-20 w-full bg-[#050507] text-[#f4f4f6] py-20 sm:py-28 md:py-32 border-t border-white/10 overflow-hidden"
      style={{
        paddingInline: 'var(--pad-x)',
      }}
    >
      {/* Subtle ambient lavender & studio glow behind smoked glass */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full opacity-25 blur-[130px]"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(107, 94, 158, 0.45) 0%, rgba(54, 214, 126, 0.12) 50%, transparent 75%)',
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div
          data-reveal
          data-reveal-delay="0"
          className="reveal-item flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-10 sm:mb-14"
        >
          <div>
            <div className="flex items-center gap-2 font-mono text-[0.65rem] sm:text-[0.7rem] uppercase tracking-[0.2em] text-white/38 mb-2">
              <span className="w-1.5 h-1.5 bg-[#36d67e] rounded-full shadow-[0_0_8px_#36d67e]" />
              <span>CORE CAPABILITIES // VERIFIED SYSTEMS</span>
            </div>
            <h2 className="glass-headline-gradient font-inter font-medium text-2xl sm:text-4xl md:text-5xl tracking-[-0.04em] leading-[1.02]">
              ENGINEERED FOR SCALE
            </h2>
          </div>
          <p className="font-inter text-white/55 text-xs sm:text-sm max-w-md leading-relaxed">
            NOIR deploys autonomous voice agents, WhatsApp AI bots, n8n pipelines,
            and 3D web platforms that eliminate manual overhead.
          </p>
        </div>

        {/* 3 Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-16 sm:mb-24">
          {capabilities.map((cap, capIdx) => (
            <div
              key={cap.id}
              data-reveal
              data-reveal-delay={String(capIdx * 100)}
              className="reveal-item group smoked-glass-card rounded-[16px] p-5 sm:p-7 md:p-8 flex flex-col justify-between"
            >
              {/* Corner Brackets */}
              <div className="absolute top-2 left-2 text-white/25 group-hover:text-[#b9abff]/70 transition-colors">
                <CornerTopLeft style={{ width: '10px', height: '10px' }} />
              </div>
              <div className="absolute top-2 right-2 text-white/25 group-hover:text-[#b9abff]/70 transition-colors">
                <CornerTopRight style={{ width: '10px', height: '10px' }} />
              </div>
              <div className="absolute bottom-2 left-2 text-white/25 group-hover:text-[#b9abff]/70 transition-colors">
                <CornerBottomLeft style={{ width: '10px', height: '10px' }} />
              </div>
              <div className="absolute bottom-2 right-2 text-white/25 group-hover:text-[#b9abff]/70 transition-colors">
                <CornerBottomRight style={{ width: '10px', height: '10px' }} />
              </div>

              <div>
                {/* Header */}
                <div className="flex items-center justify-between gap-3 mb-4 sm:mb-5">
                  <div className="p-2.5 rounded-[10px] bg-white/[0.04] border border-white/10 group-hover:border-[#b9abff]/35 transition-colors">
                    {cap.icon}
                  </div>
                  <span className="font-mono text-[0.62rem] sm:text-[0.65rem] text-white/38 font-medium tracking-[0.2em] uppercase">
                    {cap.code}
                  </span>
                </div>

                <h3 className="font-inter font-semibold text-base sm:text-lg md:text-xl text-[#f4f4f6] tracking-[-0.02em] leading-snug">
                  {cap.title}
                </h3>
                <div className="font-inter text-xs text-[#b9abff]/80 font-medium mt-1">
                  {cap.subtitle}
                </div>

                <p className="mt-3.5 font-inter text-xs text-white/55 leading-relaxed">
                  {cap.description}
                </p>

                {/* Features List */}
                <div className="mt-5 pt-4 border-t border-white/10 space-y-2.5">
                  {cap.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-2.5 text-xs text-white/70 font-inter">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#36d67e] shrink-0" />
                      <span className="leading-snug">{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Action */}
              <div className="mt-6 sm:mt-8 pt-4 sm:pt-5 border-t border-white/10 flex items-center justify-between gap-3">
                <span className="font-mono font-semibold text-xs text-[#dcdce0]">
                  {cap.metric}
                </span>

                <button
                  type="button"
                  onClick={() => onSelectService()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[6px] bg-[#f4f4f6] hover:bg-[#36d67e] text-[#050507] font-inter font-medium text-[0.72rem] uppercase tracking-wider transition-colors cursor-pointer active:scale-95"
                >
                  <span>DEPLOY</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Proven Deployments & Live Demos Header */}
        <div className="pt-10 border-t border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 sm:gap-4 mb-8 sm:mb-10">
            <div>
              <div className="font-mono text-[0.68rem] sm:text-xs text-white/38 uppercase tracking-[0.2em] mb-1.5 font-medium">
                [ PROVEN SYSTEMS &amp; LIVE DEMOS ]
              </div>
              <h3 className="glass-headline-gradient font-inter font-medium text-xl sm:text-2xl md:text-3xl tracking-[-0.03em]">
                BUILT &amp; SHIPPED IN PRODUCTION
              </h3>
            </div>
            <span className="font-mono text-[0.68rem] sm:text-xs text-white/38 tracking-wider">
              WITH LIVE LOOM RECORDINGS &amp; WEB APPS
            </span>
          </div>

          {/* Proven Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {PROVEN_PROJECTS.map((proj, projIdx) => (
              <div
                key={proj.id}
                data-reveal
                data-reveal-delay={String(projIdx * 80)}
                className="reveal-item group smoked-glass-card rounded-[16px] p-5 sm:p-6 flex flex-col justify-between transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[0.62rem] sm:text-[0.65rem] text-white/40 font-medium uppercase tracking-wider">
                      {proj.category}
                    </span>
                    <span className="font-mono text-[0.62rem] sm:text-[0.65rem] px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-[#dcdce0] font-medium">
                      {proj.badge}
                    </span>
                  </div>

                  <h4 className="font-inter font-semibold text-sm sm:text-base text-[#f4f4f6] tracking-[-0.015em] leading-snug">
                    {proj.title}
                  </h4>

                  <p className="mt-2.5 font-inter text-xs text-white/55 leading-relaxed">
                    {proj.description}
                  </p>

                  <div className="mt-3.5 pt-3 border-t border-white/10 flex flex-wrap gap-1.5">
                    {proj.tech.map((t, idx) => (
                      <span
                        key={idx}
                        className="font-mono text-[0.62rem] sm:text-[0.65rem] px-2 py-0.5 rounded bg-white/[0.04] border border-white/10 text-white/65"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Impact & Action Links */}
                <div className="mt-5 sm:mt-6 pt-3.5 sm:pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <span className="font-mono text-[0.68rem] sm:text-[0.7rem] font-semibold text-[#dcdce0] leading-tight">
                    {proj.impact}
                  </span>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {proj.loomUrl && (
                      <a
                        href={proj.loomUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[6px] bg-white/[0.06] hover:bg-[#b9abff] text-white/80 hover:text-[#050507] border border-white/10 font-mono text-[0.62rem] sm:text-[0.65rem] font-bold uppercase tracking-wider transition-colors"
                      >
                        <Play className="w-2.5 h-2.5 fill-current" />
                        <span>LOOM</span>
                      </a>
                    )}

                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[6px] bg-[#f4f4f6] hover:bg-[#36d67e] text-[#050507] font-mono text-[0.62rem] sm:text-[0.65rem] font-bold uppercase tracking-wider transition-colors"
                      >
                        <ExternalLink className="w-2.5 h-2.5" />
                        <span>LIVE</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
