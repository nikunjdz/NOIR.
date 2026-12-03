import { type ReactNode, useEffect, useRef, useState } from 'react';
import {
  PhoneCall,
  GitBranch,
  CalendarCheck,
  ShieldCheck,
  MessageSquare,
  Sparkles,
  Bell,
  Share2,
  Video,
  UserCheck,
  BarChart3,
  TrendingUp,
  Layers,
  Zap,
  Database,
  MousePointerClick,
  Play,
  ExternalLink,
  ArrowUpRight,
} from 'lucide-react';
import { ASSETS } from './SkyTearCanvas';
import { PROVEN_PROJECTS } from '../data';

interface FeaturesSectionProps {
  onSelectService: () => void;
}

interface TabSpec {
  id: string;
  label: string;
  heading: string;
  paragraph: string;
  items: { title: string; desc: string; icon: ReactNode }[];
  chartTag: string;
  bars: number[];
  highlightDay: number; // 0 = Mon .. 6 = Sun
  lineHeightPct: number;
}

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const TABS: TabSpec[] = [
  {
    id: 'voice-n8n',
    label: 'Voice & n8n',
    heading: 'Instant AI voice call qualification',
    paragraph:
      'When a prospect fills your form, our AI voice agent calls within 15 seconds, qualifies budget and timeline, and syncs directly into your CRM.',
    items: [
      {
        title: '< 15s AI Calling',
        desc: 'Immediate outbound voice dispatch',
        icon: <PhoneCall className="w-4 h-4 text-[#2b8bf2]" strokeWidth={1.75} />,
      },
      {
        title: 'Qualification',
        desc: 'Multi-branch budget & fit dialogues',
        icon: <GitBranch className="w-4 h-4 text-[#2b8bf2]" strokeWidth={1.75} />,
      },
      {
        title: 'Calendar Sync',
        desc: 'Direct booking & CRM webhooks',
        icon: <CalendarCheck className="w-4 h-4 text-[#2b8bf2]" strokeWidth={1.75} />,
      },
      {
        title: 'n8n Fallbacks',
        desc: 'Self-healing error recovery loops',
        icon: <ShieldCheck className="w-4 h-4 text-[#2b8bf2]" strokeWidth={1.75} />,
      },
    ],
    chartTag: '< 15s Response',
    bars: [14, 56, 74, 100, 74, 56, 56],
    highlightDay: 2, // Wed
    lineHeightPct: 60,
  },
  {
    id: 'whatsapp-ai',
    label: 'WhatsApp AI',
    heading: 'Autonomous WhatsApp & Gemini bots',
    paragraph:
      'Custom Google Gemini conversational agents handling customer support, appointment booking, follow-ups and rehab tracking 24/7 — saving 25+ hours every week.',
    items: [
      {
        title: 'Gemini AI',
        desc: 'Context-aware dynamic replies',
        icon: <Sparkles className="w-4 h-4 text-[#2b8bf2]" strokeWidth={1.75} />,
      },
      {
        title: 'Appointments',
        desc: 'Automated scheduling & reminders',
        icon: <Bell className="w-4 h-4 text-[#2b8bf2]" strokeWidth={1.75} />,
      },
      {
        title: 'Client Tracking',
        desc: 'Automated check-ins & coaching ops',
        icon: <MessageSquare className="w-4 h-4 text-[#2b8bf2]" strokeWidth={1.75} />,
      },
      {
        title: 'Multi-channel',
        desc: 'WhatsApp, ManyChat & Instagram',
        icon: <Share2 className="w-4 h-4 text-[#2b8bf2]" strokeWidth={1.75} />,
      },
    ],
    chartTag: '25+ hrs saved',
    bars: [40, 48, 62, 70, 96, 30, 22],
    highlightDay: 4, // Fri
    lineHeightPct: 38,
  },
  {
    id: 'ai-ads',
    label: 'AI Creatives',
    heading: 'Programmatic AI ad generation',
    paragraph:
      'High-converting generative video hooks, realistic AI UGC avatars, and algorithmic A/B testing multiplying ROAS across Meta and Google.',
    items: [
      {
        title: 'Video Hooks',
        desc: 'Generative scroll-stopping openers',
        icon: <Video className="w-4 h-4 text-[#2b8bf2]" strokeWidth={1.75} />,
      },
      {
        title: 'UGC Avatars',
        desc: 'Lifelike synthetic ad presenters',
        icon: <UserCheck className="w-4 h-4 text-[#2b8bf2]" strokeWidth={1.75} />,
      },
      {
        title: 'A/B Matrix',
        desc: 'Automated creative split testing',
        icon: <BarChart3 className="w-4 h-4 text-[#2b8bf2]" strokeWidth={1.75} />,
      },
      {
        title: '4.8x ROAS',
        desc: 'Programmatic spend optimization',
        icon: <TrendingUp className="w-4 h-4 text-[#2b8bf2]" strokeWidth={1.75} />,
      },
    ],
    chartTag: '4.8x ROAS',
    bars: [30, 44, 58, 88, 72, 90, 64],
    highlightDay: 3, // Thu
    lineHeightPct: 50,
  },
  {
    id: '3d-web',
    label: '3D Platforms',
    heading: '3D websites & conversion funnels',
    paragraph:
      'Sub-100ms loading digital platforms with interactive 3D shaders, custom RAG knowledgebases, and automated lead capture engineered for scale.',
    items: [
      {
        title: 'WebGL Shaders',
        desc: 'Interactive GPU-driven surfaces',
        icon: <Layers className="w-4 h-4 text-[#2b8bf2]" strokeWidth={1.75} />,
      },
      {
        title: '99/100 Speed',
        desc: 'Sub-100ms edge page delivery',
        icon: <Zap className="w-4 h-4 text-[#2b8bf2]" strokeWidth={1.75} />,
      },
      {
        title: 'RAG Models',
        desc: 'Custom fine-tuned LLM pipelines',
        icon: <Database className="w-4 h-4 text-[#2b8bf2]" strokeWidth={1.75} />,
      },
      {
        title: 'Lead Capture',
        desc: 'Direct CRM & Tally intake sync',
        icon: <MousePointerClick className="w-4 h-4 text-[#2b8bf2]" strokeWidth={1.75} />,
      },
    ],
    chartTag: '99/100 Speed',
    bars: [52, 92, 66, 60, 78, 36, 44],
    highlightDay: 1, // Tue
    lineHeightPct: 30,
  },
];

export function FeaturesSection({ onSelectService }: FeaturesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const imageCardRef = useRef<HTMLDivElement>(null);
  const bgImgRef = useRef<HTMLImageElement>(null);
  const chartCardRef = useRef<HTMLDivElement>(null);

  const [activeIdx, setActiveIdx] = useState(0);
  const [displayedIdx, setDisplayedIdx] = useState(0);
  const [textTransitioning, setTextTransitioning] = useState(false);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [tabHover, setTabHover] = useState(false);
  const [progressKey, setProgressKey] = useState(0);

  // Scroll reveal for staggered elements
  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll<HTMLElement>('.sky-reveal');
    if (!els || els.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const delay = el.dataset.delay ?? '0';
            el.style.transitionDelay = `${delay}ms`;
            el.classList.add('is-visible');
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.1 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Auto-advance every 4.2s unless paused or stopped
  useEffect(() => {
    if (!autoAdvance || tabHover) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % TABS.length);
      setProgressKey((k) => k + 1);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [autoAdvance, tabHover]);

  // Blur 6px + drop 14px + fade on tab change
  useEffect(() => {
    if (activeIdx === displayedIdx) return;
    setTextTransitioning(true);
    const t = window.setTimeout(() => {
      setDisplayedIdx(activeIdx);
      setTextTransitioning(false);
    }, 200);
    return () => window.clearTimeout(t);
  }, [activeIdx, displayedIdx]);

  const handleTabClick = (idx: number) => {
    setAutoAdvance(false);
    setActiveIdx(idx);
    setProgressKey((k) => k + 1);
  };

  // Interactive parallax on Statues collage + Frosted Glass Chart Card
  const handleImagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const box = imageCardRef.current;
    if (!box) return;
    const rect = box.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;

    if (bgImgRef.current) {
      bgImgRef.current.style.transform = `translate3d(${(-nx * 10).toFixed(2)}px, ${(-ny * 10).toFixed(2)}px, 0) scale(1.05)`;
    }
    if (chartCardRef.current) {
      chartCardRef.current.style.transform = `perspective(900px) translate3d(${(nx * 14).toFixed(2)}px, ${(ny * 14).toFixed(2)}px, 0) rotateX(${(-ny * 4).toFixed(2)}deg) rotateY(${(nx * 4).toFixed(2)}deg)`;
    }
  };

  const handleImagePointerLeave = () => {
    if (bgImgRef.current) {
      bgImgRef.current.style.transform = 'translate3d(0, 0, 0) scale(1.05)';
    }
    if (chartCardRef.current) {
      chartCardRef.current.style.transform =
        'perspective(900px) translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg)';
    }
  };

  const tab = TABS[displayedIdx];
  const barTab = TABS[activeIdx];

  return (
    <section
      ref={sectionRef}
      id="features-section"
      className="w-full bg-white px-4 sm:px-8 min-[1100px]:px-14"
      style={{
        paddingTop: 'clamp(70px, 10.4vw, 150px)',
      }}
    >
      {/* Main 2-column showcase: stack below 860px with image first */}
      <div
        id="capabilities-section"
        className="flex flex-col-reverse min-[860px]:flex-row items-stretch justify-between gap-10 min-[860px]:gap-12"
      >
        {/* Left Column: Tab bar + Heading + Paragraph + 2x2 Features */}
        <div className="flex-1 flex flex-col justify-between min-w-0">
          <div>
            {/* Solid blue tab bar (up to 580px wide, 52px tall, 6px padding) */}
            <div
              className="sky-reveal relative w-full max-w-[580px] h-[52px] bg-[#2b8bf2] p-[6px] grid grid-cols-4 items-center select-none"
              data-delay="0"
              onMouseEnter={() => setTabHover(true)}
              onMouseLeave={() => setTabHover(false)}
            >
              {/* Sliding white slab (0.55s cubic-bezier(.2,.8,.2,1)) */}
              <div
                aria-hidden="true"
                className="absolute top-[6px] bottom-[6px] left-[6px] bg-white pointer-events-none"
                style={{
                  width: 'calc((100% - 12px) / 4)',
                  transform: `translateX(${activeIdx * 100}%)`,
                  transition: 'transform 0.55s cubic-bezier(.2, .8, .2, 1)',
                }}
              />

              {TABS.map((t, i) => {
                const isActive = i === activeIdx;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => handleTabClick(i)}
                    className={`relative z-10 h-full flex items-center justify-center font-sans-tight font-medium text-[12px] sm:text-[14px] tracking-[-0.01em] bg-transparent border-0 cursor-pointer transition-colors duration-300 px-1 ${
                      isActive ? 'text-[#14161c]' : 'text-white hover:text-white/85'
                    }`}
                  >
                    <span className="truncate">{t.label}</span>
                    {isActive && autoAdvance && !tabHover && (
                      <span
                        key={progressKey}
                        className="absolute bottom-[2px] left-2 right-2 h-[2px] bg-[#2b8bf2]/25 overflow-hidden"
                      >
                        <span
                          className="block h-full bg-[#2b8bf2] origin-left"
                          style={{
                            animation: 'tabProgress 4.2s linear forwards',
                          }}
                        />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Heading + Paragraph with blur/drop transition */}
            <div
              className="sky-reveal mt-10 sm:mt-14 transition-all duration-300"
              data-delay="70"
              style={{
                filter: textTransitioning ? 'blur(6px)' : 'blur(0px)',
                transform: textTransitioning ? 'translateY(14px)' : 'translateY(0)',
                opacity: textTransitioning ? 0 : 1,
                transitionTimingFunction: 'cubic-bezier(.2, .8, .2, 1)',
              }}
            >
              <h2
                className="font-serif-editorial text-[#14161c] m-0"
                style={{
                  fontSize: 'clamp(34px, 3.75vw, 54px)',
                  lineHeight: 1.02,
                  maxWidth: '8.7em',
                  letterSpacing: '-0.03em',
                }}
              >
                {tab.heading}
              </h2>
              <p
                className="mt-5 text-[#7b7f8a] m-0"
                style={{
                  fontSize: '17.5px',
                  lineHeight: 1.5,
                  maxWidth: '27.5em',
                }}
              >
                {tab.paragraph}
              </p>
            </div>
          </div>

          {/* 4 Feature items in 2x2 grid pinned to bottom (1 col below 480px) */}
          <div
            className="sky-reveal mt-12 min-[860px]:mt-16 grid grid-cols-1 min-[480px]:grid-cols-2 gap-x-8 gap-y-7 max-w-[560px]"
            data-delay="140"
            style={{
              filter: textTransitioning ? 'blur(6px)' : 'blur(0px)',
              transform: textTransitioning ? 'translateY(14px)' : 'translateY(0)',
              opacity: textTransitioning ? 0 : 1,
              transition: 'all 0.3s cubic-bezier(.2, .8, .2, 1)',
            }}
          >
            {tab.items.map((item) => (
              <div key={item.title} className="flex flex-col items-start gap-1.5">
                <div className="mb-1">{item.icon}</div>
                <div className="font-sans-tight font-medium text-[16.5px] text-[#14161c] leading-snug">
                  {item.title}
                </div>
                <div className="font-sans-tight text-[14.5px] text-[#7b7f8a] leading-snug">
                  {item.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Statues Collage (43.5% width) + Floating Glass Chart Card */}
        <div
          ref={imageCardRef}
          onPointerMove={handleImagePointerMove}
          onPointerLeave={handleImagePointerLeave}
          data-delay="100"
          className="sky-reveal relative w-full min-[860px]:w-[43.5%] shrink-0 overflow-hidden bg-[#dde7f4]"
          style={{
            minHeight: 'clamp(340px, 37.5vw, 540px)',
          }}
        >
          <img
            ref={bgImgRef}
            src={ASSETS.statues}
            alt="Classical statues collage against sky"
            crossOrigin="anonymous"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-300"
            style={{
              transform: 'translate3d(0, 0, 0) scale(1.05)',
              transitionTimingFunction: 'cubic-bezier(.2, .8, .2, 1)',
            }}
          />

          {/* Floating Glass Chart Card over top-right corner */}
          <div
            ref={chartCardRef}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-[66%] min-[480px]:w-[54%] max-w-[340px] p-2.5 sm:p-3 transition-transform duration-300"
            style={{
              background: 'rgba(255, 255, 255, 0.34)',
              backdropFilter: 'blur(14px)',
              WebkitBackdropFilter: 'blur(14px)',
              borderRadius: '10px',
              boxShadow: '0 20px 45px rgba(20, 22, 28, 0.16)',
              transitionTimingFunction: 'cubic-bezier(.2, .8, .2, 1)',
            }}
          >
            <div className="bg-white rounded-[6px] p-3.5 sm:p-4 relative">
              {/* Chart Plot Area */}
              <div className="relative h-[135px] sm:h-[155px] flex items-end justify-between gap-1.5 sm:gap-2 pt-5">
                {/* Dashed horizontal guide line + blue pill tag at left end */}
                <div
                  className="absolute left-0 right-0 flex items-center pointer-events-none transition-all duration-700"
                  style={{
                    bottom: `${barTab.lineHeightPct}%`,
                    transitionTimingFunction: 'cubic-bezier(.2, .8, .2, 1)',
                  }}
                >
                  <span className="relative z-10 px-2 py-0.5 rounded-full bg-[#2b8bf2] text-white font-sans-tight font-medium text-[10.5px] leading-tight whitespace-nowrap shadow-xs">
                    {barTab.chartTag}
                  </span>
                  <div
                    className="flex-1 h-[1px] border-t border-dashed border-[#c7cbd4]"
                    style={{ marginLeft: '4px' }}
                  />
                </div>

                {/* 7 Rounded Bars (Mon-Sun) */}
                {barTab.bars.map((val, i) => {
                  const isHl = i === barTab.highlightDay;
                  return (
                    <div
                      key={DAYS[i]}
                      className="flex-1 h-full flex flex-col justify-end items-center relative"
                    >
                      <div
                        className="w-full rounded-[4px] relative transition-all duration-[900ms]"
                        style={{
                          height: `${val}%`,
                          backgroundColor: isHl ? '#2b8bf2' : '#e6e7ea',
                          transitionDelay: `${i * 45}ms`,
                          transitionTimingFunction: 'cubic-bezier(.2, .8, .2, 1)',
                        }}
                      >
                        {isHl && (
                          <div className="absolute top-1.5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-white block" />
                            <span className="w-2.5 h-[1.5px] bg-white/80 block" />
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Weekday Labels */}
              <div className="mt-2 grid grid-cols-7 gap-1.5 sm:gap-2 text-center">
                {DAYS.map((d, i) => (
                  <span
                    key={d}
                    className={`font-sans-tight text-[10px] sm:text-[11px] ${
                      i === barTab.highlightDay
                        ? 'text-[#14161c] font-semibold'
                        : 'text-[#7b7f8a]'
                    }`}
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Keyframes for tab progress bar */}
      <style>{`
        @keyframes tabProgress {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
      `}</style>

      {/* Proven Systems & Live Demos (NOIR's 5 Production Systems in exact Sky Tear paper/hairline/blue style) */}
      <div
        id="proven-section"
        className="mt-20 sm:mt-28 pt-14 sm:pt-20 border-t border-[#e6e7ea]"
      >
        <div
          className="sky-reveal flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12"
          data-delay="0"
        >
          <div>
            <div className="font-sans-tight text-[12px] uppercase tracking-[0.14em] text-[#2b8bf2] font-medium mb-2">
              Proven Systems &amp; Live Demos
            </div>
            <h3
              className="font-serif-editorial text-[#14161c] m-0"
              style={{
                fontSize: 'clamp(30px, 3.3vw, 48px)',
                lineHeight: 1.0,
                letterSpacing: '-0.03em',
              }}
            >
              Built &amp; shipped in production
            </h3>
          </div>
          <button
            type="button"
            onClick={onSelectService}
            className="self-start md:self-auto h-[46px] px-7 bg-[#2b8bf2] hover:bg-[#1f78dc] text-white font-sans-tight font-medium text-[15px] border-0 cursor-pointer transition-colors inline-flex items-center gap-2"
          >
            <span>Deploy System</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Crisp Hairline Grid of PROVEN_PROJECTS (no rounded corners) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#e6e7ea]">
          {PROVEN_PROJECTS.map((proj, idx) => (
            <div
              key={proj.id}
              data-delay={String(idx * 65)}
              className="sky-reveal bg-white border-r border-b border-[#e6e7ea] p-6 sm:p-8 flex flex-col justify-between hover:bg-[#f9fafb] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-sans-tight text-[11px] uppercase tracking-[0.12em] text-[#7b7f8a] font-medium">
                    {proj.code} &middot; {proj.category}
                  </span>
                  <span className="font-sans-tight text-[11px] px-2 py-0.5 bg-[#2b8bf2]/10 text-[#2b8bf2] font-medium">
                    {proj.badge}
                  </span>
                </div>

                <h4 className="font-serif-editorial text-[24px] leading-[1.12] tracking-[-0.02em] text-[#14161c] m-0">
                  {proj.title}
                </h4>

                <p className="mt-3 font-sans-tight text-[14.5px] text-[#7b7f8a] leading-[1.5]">
                  {proj.description}
                </p>

                <div className="mt-4 pt-4 border-t border-[#e6e7ea] flex flex-wrap gap-1.5">
                  {proj.tech.map((t) => (
                    <span
                      key={t}
                      className="font-sans-tight text-[11.5px] px-2 py-0.5 border border-[#e6e7ea] text-[#7b7f8a] bg-white"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#e6e7ea] flex items-center justify-between gap-3">
                <span className="font-sans-tight text-[13px] font-medium text-[#14161c]">
                  {proj.impact}
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  {proj.loomUrl && (
                    <a
                      href={proj.loomUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 border border-[#e6e7ea] hover:border-[#14161c] text-[#14161c] font-sans-tight text-[12px] font-medium no-underline transition-colors"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>Loom</span>
                    </a>
                  )}
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#2b8bf2] hover:bg-[#1f78dc] text-white font-sans-tight text-[12px] font-medium no-underline transition-colors"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>Live</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}

          {/* 6th Grid Cell: Direct Intake / Custom Architecture */}
          <div
            data-delay="325"
            className="sky-reveal bg-[#f6f8fb] border-r border-b border-[#e6e7ea] p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="font-sans-tight text-[11px] uppercase tracking-[0.12em] text-[#2b8bf2] font-medium mb-4">
                CUSTOM ARCHITECTURE
              </div>
              <h4 className="font-serif-editorial text-[26px] leading-[1.12] tracking-[-0.02em] text-[#14161c] m-0">
                Engineered for your daily workflow
              </h4>
              <p className="mt-3 font-sans-tight text-[14.5px] text-[#7b7f8a] leading-[1.5]">
                Your business should serve your life, not consume it. Let our algorithms
                handle the heavy lifting while you focus on the vision.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#e6e7ea]">
              <button
                type="button"
                onClick={onSelectService}
                className="w-full h-[44px] bg-[#14161c] hover:bg-[#2b8bf2] text-white font-sans-tight text-[14px] font-medium border-0 cursor-pointer transition-colors flex items-center justify-center gap-2"
              >
                <span>Initialize NOIR</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
