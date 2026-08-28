import { ArrowUpRight, Cpu, Zap, Globe, CheckCircle2 } from 'lucide-react';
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
  const capabilities = [
    {
      id: 'n8n-automation',
      code: 'SYS-01',
      title: 'N8N WORKFLOW AUTOMATION',
      subtitle: 'Self-Operating Business Infrastructure',
      description:
        'Architect end-to-end autonomous pipelines connecting your CRM, lead intake, messaging, and finance without manual human intervention.',
      metric: '85% Cost Reduction',
      icon: <Cpu className="w-5 h-5 text-black" />,
      features: [
        'Multi-agent n8n & Python pipelines',
        'Instant CRM & Airtable/Notion sync',
        'Autonomous WhatsApp & Email bots',
        'Self-healing error fallback triggers',
      ],
    },
    {
      id: 'ai-ads',
      code: 'SYS-02',
      title: 'AI AD GENERATION & SCALING',
      subtitle: 'Algorithmic High-ROAS Creative Engine',
      description:
        'Generate hundreds of high-converting AI video hooks, realistic UGC avatars, and targeted ad copy optimized for Meta, TikTok & Google.',
      metric: '4.8x Average ROAS',
      icon: <Zap className="w-5 h-5 text-black" />,
      features: [
        'Generative AI video hooks & UGC avatars',
        'Automated A/B creative split testing',
        'Programmatic budget rebalancing',
        'Real-time conversion telemetry',
      ],
    },
    {
      id: 'web-architecture',
      code: 'SYS-03',
      title: '3D WEBSITES & FUNNELS',
      subtitle: 'Immersive High-Speed Conversion Platforms',
      description:
        'Bleeding-edge 3D interactive web experiences that captivate prospects immediately. Engineered for sub-100ms loading speeds and maximal sales conversion.',
      metric: 'Sub-100ms Load Time',
      icon: <Globe className="w-5 h-5 text-black" />,
      features: [
        'Interactive 3D shaders & scroll physics',
        'Ultra-fast React / Next.js architecture',
        'Integrated lead capture & Cal.com booking',
        'Full mobile-first responsiveness',
      ],
    },
  ];

  return (
    <section
      id="capabilities-section"
      className="relative z-20 w-full bg-white text-black py-20 sm:py-28 border-t border-black/5"
      style={{
        paddingInline: 'var(--pad-x)',
      }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-2.5 font-mono text-[0.7rem] uppercase tracking-widest text-zinc-500 mb-2">
              <span className="w-1.5 h-1.5 bg-black rounded-full" />
              <span>CAPABILITIES & ARCHITECTURE</span>
            </div>
            <h2 className="font-orbitron font-extrabold text-2xl sm:text-4xl text-black uppercase tracking-wide leading-tight">
              ENGINEERED FOR SUPREMACY
            </h2>
          </div>
          <p className="font-jakarta text-zinc-600 text-xs sm:text-sm max-w-md">
            NOIR replaces operational friction with autonomous machine speed.
            Select a system below to deploy.
          </p>
        </div>

        {/* 3 Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {capabilities.map((cap) => (
            <div
              key={cap.id}
              className="group relative bg-white border border-black/15 p-6 sm:p-8 rounded-sm shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              {/* Corner Brackets */}
              <div className="absolute top-0 left-0 text-black">
                <CornerTopLeft style={{ width: '12px', height: '12px' }} />
              </div>
              <div className="absolute top-0 right-0 text-black">
                <CornerTopRight style={{ width: '12px', height: '12px' }} />
              </div>
              <div className="absolute bottom-0 left-0 text-black">
                <CornerBottomLeft style={{ width: '12px', height: '12px' }} />
              </div>
              <div className="absolute bottom-0 right-0 text-black">
                <CornerBottomRight style={{ width: '12px', height: '12px' }} />
              </div>

              <div>
                {/* Header */}
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="p-2.5 rounded-sm bg-zinc-100 border border-black/5">
                    {cap.icon}
                  </div>
                  <span className="font-mono text-[0.65rem] text-zinc-500 font-bold tracking-widest uppercase">
                    {cap.code}
                  </span>
                </div>

                <h3 className="font-orbitron font-bold text-lg sm:text-xl text-black uppercase tracking-wide">
                  {cap.title}
                </h3>
                <div className="font-jakarta text-xs text-zinc-500 font-medium mt-1">
                  {cap.subtitle}
                </div>

                <p className="mt-4 font-jakarta text-xs text-zinc-600 leading-relaxed">
                  {cap.description}
                </p>

                {/* Features List */}
                <div className="mt-6 pt-5 border-t border-black/10 space-y-2">
                  {cap.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-zinc-700 font-jakarta">
                      <CheckCircle2 className="w-3.5 h-3.5 text-black shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Action */}
              <div className="mt-8 pt-5 border-t border-black/10 flex items-center justify-between gap-3">
                <span className="font-mono font-bold text-xs text-black">
                  {cap.metric}
                </span>

                <button
                  type="button"
                  onClick={() => onSelectService(cap.title)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-black hover:bg-zinc-800 text-white font-jakarta font-semibold text-[0.7rem] uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <span>DEPLOY</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
