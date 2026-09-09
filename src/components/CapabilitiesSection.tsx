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
  onSelectService: (serviceName: string) => void;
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
      icon: <PhoneCall className="w-4 h-4 sm:w-5 sm:h-5 text-black" />,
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
      icon: <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 text-black" />,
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
      icon: <Globe className="w-4 h-4 sm:w-5 sm:h-5 text-black" />,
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
      className="relative z-20 w-full bg-white text-black py-16 sm:py-24 md:py-28 border-t border-black/5"
      style={{
        paddingInline: 'var(--pad-x)',
      }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div
          data-reveal
          data-reveal-delay="0"
          className="reveal-item flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-10 sm:mb-14"
        >
          <div>
            <div className="flex items-center gap-2 font-mono text-[0.65rem] sm:text-[0.7rem] uppercase tracking-widest text-zinc-500 mb-1.5">
              <span className="w-1.5 h-1.5 bg-black rounded-full" />
              <span>CORE CAPABILITIES // VERIFIED SYSTEMS</span>
            </div>
            <h2 className="font-orbitron font-extrabold text-xl sm:text-3xl md:text-4xl text-black uppercase tracking-wide leading-tight">
              ENGINEERED FOR SCALE
            </h2>
          </div>
          <p className="font-jakarta text-zinc-600 text-xs sm:text-sm max-w-md leading-relaxed">
            NOIR deploys autonomous voice agents, WhatsApp AI bots, n8n pipelines,
            and 3D web platforms that eliminate manual overhead.
          </p>
        </div>

        {/* 3 Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-16 sm:mb-20">
          {capabilities.map((cap, capIdx) => (
            <div
              key={cap.id}
              data-reveal
              data-reveal-delay={String(capIdx * 100)}
              className="reveal-item group relative bg-white border border-black/15 p-5 sm:p-7 md:p-8 rounded-sm shadow-sm hover:shadow-xl flex flex-col justify-between"
            >
              {/* Corner Brackets */}
              <div className="absolute top-0 left-0 text-black">
                <CornerTopLeft style={{ width: '11px', height: '11px' }} />
              </div>
              <div className="absolute top-0 right-0 text-black">
                <CornerTopRight style={{ width: '11px', height: '11px' }} />
              </div>
              <div className="absolute bottom-0 left-0 text-black">
                <CornerBottomLeft style={{ width: '11px', height: '11px' }} />
              </div>
              <div className="absolute bottom-0 right-0 text-black">
                <CornerBottomRight style={{ width: '11px', height: '11px' }} />
              </div>

              <div>
                {/* Header */}
                <div className="flex items-center justify-between gap-3 mb-4 sm:mb-5">
                  <div className="p-2 sm:p-2.5 rounded-sm bg-zinc-100 border border-black/5">
                    {cap.icon}
                  </div>
                  <span className="font-mono text-[0.62rem] sm:text-[0.65rem] text-zinc-500 font-bold tracking-widest uppercase">
                    {cap.code}
                  </span>
                </div>

                <h3 className="font-orbitron font-bold text-base sm:text-lg md:text-xl text-black uppercase tracking-wide leading-snug">
                  {cap.title}
                </h3>
                <div className="font-jakarta text-xs text-zinc-500 font-medium mt-1">
                  {cap.subtitle}
                </div>

                <p className="mt-3.5 font-jakarta text-xs text-zinc-600 leading-relaxed">
                  {cap.description}
                </p>

                {/* Features List */}
                <div className="mt-5 pt-4 border-t border-black/10 space-y-2">
                  {cap.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-zinc-700 font-jakarta">
                      <CheckCircle2 className="w-3.5 h-3.5 text-black shrink-0" />
                      <span className="leading-snug">{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Action */}
              <div className="mt-6 sm:mt-8 pt-4 sm:pt-5 border-t border-black/10 flex items-center justify-between gap-3">
                <span className="font-mono font-bold text-xs text-black">
                  {cap.metric}
                </span>

                <button
                  type="button"
                  onClick={() => onSelectService(cap.title)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-black hover:bg-zinc-800 text-white font-jakarta font-semibold text-[0.7rem] uppercase tracking-wider transition-colors cursor-pointer active:scale-95"
                >
                  <span>DEPLOY</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Proven Deployments & Live Demos Header */}
        <div className="pt-8 border-t border-black/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 sm:gap-4 mb-6 sm:mb-8">
            <div>
              <div className="font-mono text-[0.68rem] sm:text-xs text-zinc-500 uppercase tracking-widest mb-1 font-bold">
                [ PROVEN SYSTEMS &amp; LIVE DEMOS ]
              </div>
              <h3 className="font-orbitron font-bold text-lg sm:text-xl md:text-2xl text-black uppercase tracking-wide">
                BUILT &amp; SHIPPED IN PRODUCTION
              </h3>
            </div>
            <span className="font-mono text-[0.68rem] sm:text-xs text-zinc-500">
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
                className="reveal-item relative bg-zinc-50 border border-black/10 p-5 sm:p-6 rounded-sm flex flex-col justify-between hover:border-black/30 hover:shadow-md transition-all duration-300 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[0.62rem] sm:text-[0.65rem] text-zinc-500 font-bold uppercase tracking-wider">
                      {proj.category}
                    </span>
                    <span className="font-mono text-[0.62rem] sm:text-[0.65rem] px-2 py-0.5 rounded-full bg-black text-white font-semibold">
                      {proj.badge}
                    </span>
                  </div>

                  <h4 className="font-orbitron font-bold text-sm sm:text-base text-black uppercase leading-snug">
                    {proj.title}
                  </h4>

                  <p className="mt-2.5 font-jakarta text-xs text-zinc-600 leading-relaxed">
                    {proj.description}
                  </p>

                  <div className="mt-3.5 pt-3 border-t border-black/5 flex flex-wrap gap-1.5">
                    {proj.tech.map((t, idx) => (
                      <span
                        key={idx}
                        className="font-mono text-[0.62rem] sm:text-[0.65rem] px-2 py-0.5 rounded bg-white border border-black/10 text-zinc-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Impact & Action Links */}
                <div className="mt-5 sm:mt-6 pt-3.5 sm:pt-4 border-t border-black/10 flex items-center justify-between gap-3">
                  <span className="font-mono text-[0.68rem] sm:text-[0.7rem] font-bold text-black leading-tight">
                    {proj.impact}
                  </span>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {proj.loomUrl && (
                      <a
                        href={proj.loomUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-zinc-200 hover:bg-black hover:text-white text-zinc-800 font-mono text-[0.62rem] sm:text-[0.65rem] font-bold uppercase tracking-wider transition-colors"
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
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-black hover:bg-zinc-800 text-white font-mono text-[0.62rem] sm:text-[0.65rem] font-bold uppercase tracking-wider transition-colors"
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

