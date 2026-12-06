import { type ReactNode, useEffect, useRef, useState } from 'react';
import {
  Inbox,
  FileText,
  UserCheck,
  AlertTriangle,
  BookOpen,
  ClipboardList,
  Users,
  MessageSquare,
  FolderSearch,
  ListFilter,
  Sparkles,
  Send,
  GitBranch,
  ArrowLeftRight,
  KeyRound,
  FileCheck2,
  Play,
  ExternalLink,
  ArrowUpRight,
  ArrowRight,
} from 'lucide-react';
import { ASSETS } from './SkyTearCanvas';
import { WORKFLOW_DEMOS, OTHER_TOOLS_EXPERIMENTS, type ClientProject } from '../data';
import { useLocalizedPrice } from '../hooks/useLocalizedPrice';
import { TornPriceTag } from './TornPriceTag';

interface FeaturesSectionProps {
  onSelectService: () => void;
}

interface TabSpec {
  id: string;
  label: string;
  heading: string;
  paragraph: string;
  items: { title: string; desc: string; icon: ReactNode }[];
  workflowSteps: string[];
}

const TABS: TabSpec[] = [
  {
    id: 'enquiry-workflows',
    label: 'Enquiry workflows',
    heading: 'Give every new enquiry a clear next step',
    paragraph:
      'Connect your enquiry form to an agreed inbox, spreadsheet or CRM. Capture the right details, send an approved acknowledgement and give your team a clear follow-up task.',
    items: [
      {
        title: 'Enquiry capture',
        desc: 'Bring new enquiries into one agreed destination',
        icon: <Inbox className="w-4 h-4 text-[#2b8bf2]" strokeWidth={1.75} />,
      },
      {
        title: 'Useful details',
        desc: 'Collect the information your team needs next',
        icon: <FileText className="w-4 h-4 text-[#2b8bf2]" strokeWidth={1.75} />,
      },
      {
        title: 'Team handoff',
        desc: 'Route each enquiry to the right person',
        icon: <UserCheck className="w-4 h-4 text-[#2b8bf2]" strokeWidth={1.75} />,
      },
      {
        title: 'Failure handling',
        desc: 'Agree how failed runs are flagged and reviewed',
        icon: <AlertTriangle className="w-4 h-4 text-[#2b8bf2]" strokeWidth={1.75} />,
      },
    ],
    workflowSteps: [
      'Form received',
      'Details recorded',
      'Acknowledgement',
      'Team follow-up',
    ],
  },
  {
    id: 'support-assistants',
    label: 'Support assistants',
    heading: 'Handle repeat questions with a clear human handoff',
    paragraph:
      'Build an assistant around your approved FAQs and business information. Define what it can answer, what it must avoid and when a person should take over. Channel access and messaging costs are agreed before the build.',
    items: [
      {
        title: 'Approved information',
        desc: 'Start with answers and source material you approve',
        icon: <BookOpen className="w-4 h-4 text-[#2b8bf2]" strokeWidth={1.75} />,
      },
      {
        title: 'Request capture',
        desc: 'Collect details for your team to review',
        icon: <ClipboardList className="w-4 h-4 text-[#2b8bf2]" strokeWidth={1.75} />,
      },
      {
        title: 'Human handoff',
        desc: 'Send exceptions and uncertain questions to a person',
        icon: <Users className="w-4 h-4 text-[#2b8bf2]" strokeWidth={1.75} />,
      },
      {
        title: 'Channel fit',
        desc: 'Choose one suitable channel for the first setup',
        icon: <MessageSquare className="w-4 h-4 text-[#2b8bf2]" strokeWidth={1.75} />,
      },
    ],
    workflowSteps: ['Question received', 'Approved answer or human handoff'],
  },
  {
    id: 'reporting-workflows',
    label: 'Reporting workflows',
    heading: 'Turn scattered updates into a useful summary',
    paragraph:
      'Bring selected information into a scheduled digest or report. Use AI where it helps summarise text, with source links and human review for important decisions.',
    items: [
      {
        title: 'Source collection',
        desc: 'Gather updates from agreed, accessible sources',
        icon: <FolderSearch className="w-4 h-4 text-[#2b8bf2]" strokeWidth={1.75} />,
      },
      {
        title: 'Organisation',
        desc: 'Filter duplicates and structure the information',
        icon: <ListFilter className="w-4 h-4 text-[#2b8bf2]" strokeWidth={1.75} />,
      },
      {
        title: 'AI summaries',
        desc: 'Draft concise summaries for review',
        icon: <Sparkles className="w-4 h-4 text-[#2b8bf2]" strokeWidth={1.75} />,
      },
      {
        title: 'Scheduled delivery',
        desc: 'Send the report to an agreed destination',
        icon: <Send className="w-4 h-4 text-[#2b8bf2]" strokeWidth={1.75} />,
      },
    ],
    workflowSteps: ['Collect', 'Organise', 'Summarise', 'Deliver'],
  },
  {
    id: 'tool-integrations',
    label: 'Tool integrations',
    heading: 'Connect the tools your team already works in',
    paragraph:
      'Reduce repeated copying between forms, spreadsheets, inboxes and business software. I check API access and integration limits before proposing the workflow.',
    items: [
      {
        title: 'Workflow mapping',
        desc: 'Identify the trigger, data and destination',
        icon: <GitBranch className="w-4 h-4 text-[#2b8bf2]" strokeWidth={1.75} />,
      },
      {
        title: 'Data mapping',
        desc: 'Match fields and formats between systems',
        icon: <ArrowLeftRight className="w-4 h-4 text-[#2b8bf2]" strokeWidth={1.75} />,
      },
      {
        title: 'Integration checks',
        desc: 'Confirm permissions, API access and limits',
        icon: <KeyRound className="w-4 h-4 text-[#2b8bf2]" strokeWidth={1.75} />,
      },
      {
        title: 'Clear handover',
        desc: 'Document how to use and maintain the setup',
        icon: <FileCheck2 className="w-4 h-4 text-[#2b8bf2]" strokeWidth={1.75} />,
      },
    ],
    workflowSteps: ['Trigger', 'Validate', 'Update destination', 'Notify'],
  },
];

function DemoCard({ proj, delay }: { proj: ClientProject; delay: number }) {
  return (
    <div
      data-delay={String(delay)}
      className="sky-reveal min-w-0 bg-white border-r border-b border-[#e6e7ea] p-5 sm:p-8 flex flex-col justify-between hover:bg-[#f9fafb] transition-colors break-words"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="font-sans-tight text-[11px] uppercase tracking-[0.12em] text-[#7b7f8a] font-medium">
            {proj.code} &middot; {proj.category}
          </span>
          <span className="font-sans-tight text-[11px] px-2 py-0.5 bg-[#2b8bf2]/10 text-[#2b8bf2] font-medium shrink-0">
            {proj.badge}
          </span>
        </div>

        <h4 className="font-serif-editorial text-[24px] leading-[1.12] tracking-[-0.02em] text-[#14161c] m-0">
          {proj.title}
        </h4>

        <p className="mt-3 font-sans-tight text-[14.5px] text-[#7b7f8a] leading-[1.55]">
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

      <div className="mt-6 pt-4 border-t border-[#e6e7ea] flex flex-wrap items-center justify-between gap-3">
        <span className="font-sans-tight text-[12.5px] text-[#7b7f8a]">
          {proj.impact}
        </span>
        {(proj.loomUrl || proj.liveUrl) && (
          <div className="flex items-center gap-2 shrink-0">
            {proj.loomUrl && (
              <a
                href={proj.loomUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#e6e7ea] hover:border-[#14161c] text-[#14161c] font-sans-tight text-[12px] font-medium no-underline transition-colors"
              >
                <Play className="w-3 h-3 fill-current" />
                <span>{proj.loomLabel ?? 'Watch demo'}</span>
              </a>
            )}
            {proj.liveUrl && (
              <a
                href={proj.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#2b8bf2] hover:bg-[#1f78dc] text-white font-sans-tight text-[12px] font-medium no-underline transition-colors"
              >
                <ExternalLink className="w-3 h-3" />
                <span>{proj.liveLabel ?? 'Open'}</span>
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export function FeaturesSection({ onSelectService }: FeaturesSectionProps) {
  const { formattedPrice } = useLocalizedPrice();
  const sectionRef = useRef<HTMLElement>(null);
  const imageCardRef = useRef<HTMLDivElement>(null);
  const bgImgRef = useRef<HTMLImageElement>(null);
  const flowCardRef = useRef<HTMLDivElement>(null);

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
      { threshold: 0.08 }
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

  // Interactive parallax on Statues collage + Frosted Glass Workflow Card
  const handleImagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const box = imageCardRef.current;
    if (!box) return;
    const rect = box.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;

    if (bgImgRef.current) {
      bgImgRef.current.style.transform = `translate3d(${(-nx * 6).toFixed(2)}px, ${(-ny * 6).toFixed(2)}px, 0) scale(1.025)`;
    }
    if (flowCardRef.current) {
      flowCardRef.current.style.transform = `perspective(900px) translate3d(${(nx * 14).toFixed(2)}px, ${(ny * 14).toFixed(2)}px, 0) rotateX(${(-ny * 4).toFixed(2)}deg) rotateY(${(nx * 4).toFixed(2)}deg)`;
    }
  };

  const handleImagePointerLeave = () => {
    if (bgImgRef.current) {
      bgImgRef.current.style.transform = 'translate3d(0, 0, 0) scale(1)';
    }
    if (flowCardRef.current) {
      flowCardRef.current.style.transform =
        'perspective(900px) translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg)';
    }
  };

  const tab = TABS[displayedIdx];
  const activeTab = TABS[activeIdx];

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
        className="flex flex-col-reverse min-[860px]:flex-row items-start justify-between gap-10 min-[860px]:gap-12"
      >
        {/* Left Column: Tab bar + Heading + Paragraph + 2x2 Features (fixed desktop height prevents page jump across tabs) */}
        <div className="flex-1 flex flex-col justify-between min-w-0 w-full min-[860px]:h-[550px]">
          <div>
            {/* Solid blue tab bar (2x2 on phones, 1x4 sliding bar on sm+) */}
            <div
              className="sky-reveal relative w-full max-w-[640px] h-auto sm:h-[52px] bg-[#2b8bf2] p-[6px] grid grid-cols-2 sm:grid-cols-4 gap-1 sm:gap-0 items-center select-none"
              data-delay="0"
              onMouseEnter={() => setTabHover(true)}
              onMouseLeave={() => setTabHover(false)}
            >
              {/* Sliding white slab on sm+ (0.55s cubic-bezier(.2,.8,.2,1)) */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute top-[6px] bottom-[6px] left-[6px] bg-white pointer-events-none"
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
                    className={`relative z-10 h-[38px] sm:h-full flex items-center justify-center font-sans-tight font-medium text-[12px] sm:text-[13px] tracking-[-0.01em] border-0 cursor-pointer transition-colors duration-300 px-2 ${
                      isActive
                        ? 'text-[#14161c] bg-white sm:bg-transparent'
                        : 'text-white hover:text-white/85 bg-transparent'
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
              className="sky-reveal mt-6 sm:mt-8 min-h-[210px] min-[860px]:min-h-0 transition-all duration-300"
              data-delay="70"
              style={{
                filter: textTransitioning ? 'blur(6px)' : 'blur(0px)',
                transform: textTransitioning ? 'translateY(14px)' : 'translateY(0)',
                opacity: textTransitioning ? 0 : 1,
                transitionTimingFunction: 'cubic-bezier(.2, .8, .2, 1)',
              }}
            >
              <h2
                className="font-serif-editorial text-[#14161c] m-0 break-words max-w-full min-[860px]:max-w-[10.5em]"
                style={{
                  fontSize: 'clamp(28px, 3.25vw, 46px)',
                  lineHeight: 1.04,
                  letterSpacing: '-0.03em',
                }}
              >
                {tab.heading}
              </h2>
              <p
                className="mt-4 text-[#7b7f8a] m-0 max-w-full min-[860px]:max-w-[30em]"
                style={{
                  fontSize: 'clamp(15px, 1.25vw, 16.5px)',
                  lineHeight: 1.5,
                }}
              >
                {tab.paragraph}
              </p>
            </div>
          </div>

          {/* 4 Feature items in 2x2 grid pinned to bottom (1 col below 480px) */}
          <div
            className="sky-reveal mt-8 min-[860px]:mt-6 grid grid-cols-1 min-[480px]:grid-cols-2 gap-x-8 gap-y-5 max-w-[580px]"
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

        {/* Right Column: Full Uncropped Decorative Image (alt="") + Floating Example Workflow Card */}
        <div
          ref={imageCardRef}
          onPointerMove={handleImagePointerMove}
          onPointerLeave={handleImagePointerLeave}
          data-delay="100"
          className="sky-reveal relative w-full min-[860px]:w-[43.5%] shrink-0 overflow-hidden"
        >
          <img
            ref={bgImgRef}
            src={ASSETS.statues}
            alt=""
            crossOrigin="anonymous"
            className="w-full h-auto block transition-transform duration-300"
            style={{
              transform: 'translate3d(0, 0, 0) scale(1)',
              transitionTimingFunction: 'cubic-bezier(.2, .8, .2, 1)',
            }}
          />

          {/* Floating Glass Example Workflow Card (no fake performance chart) */}
          <div
            ref={flowCardRef}
            className="absolute top-2.5 right-2.5 sm:top-6 sm:right-6 w-[76%] sm:w-[58%] max-w-[340px] p-1.5 sm:p-3 transition-transform duration-300"
            style={{
              background: 'rgba(255, 255, 255, 0.34)',
              backdropFilter: 'blur(14px)',
              WebkitBackdropFilter: 'blur(14px)',
              borderRadius: '10px',
              boxShadow: '0 20px 45px rgba(20, 22, 28, 0.16)',
              transitionTimingFunction: 'cubic-bezier(.2, .8, .2, 1)',
            }}
          >
            <div className="bg-white rounded-[6px] p-2.5 sm:p-4">
              <div className="flex items-center justify-between gap-2 mb-2 sm:mb-3 pb-1.5 sm:pb-2.5 border-b border-[#e6e7ea]">
                <span className="px-2 sm:px-2.5 py-0.5 rounded-full bg-[#2b8bf2] text-white font-sans-tight font-medium text-[10px] sm:text-[11px] leading-tight shrink-0">
                  Example workflow
                </span>
                <span className="font-sans-tight text-[10px] sm:text-[11px] text-[#7b7f8a] truncate">
                  {activeTab.label}
                </span>
              </div>

              <div className="flex flex-col gap-1 sm:gap-2">
                {activeTab.workflowSteps.map((step, stepIdx) => (
                  <div
                    key={step}
                    className="flex items-center gap-2 sm:gap-2.5 px-2 py-1 sm:px-2.5 sm:py-2 bg-[#f7f8fa] border border-[#e6e7ea] rounded-[4px]"
                  >
                    <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#2b8bf2]/12 text-[#2b8bf2] font-sans-tight font-semibold text-[10px] sm:text-[11px] inline-flex items-center justify-center shrink-0">
                      {stepIdx + 1}
                    </span>
                    <span className="font-sans-tight font-medium text-[11px] sm:text-[12.5px] text-[#14161c] leading-snug flex-1 min-w-0 truncate">
                      {step}
                    </span>
                    {stepIdx < activeTab.workflowSteps.length - 1 && (
                      <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#7b7f8a] shrink-0" />
                    )}
                  </div>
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

      {/* Founder-Built Demos Section */}
      <div
        id="proven-section"
        className="mt-20 sm:mt-28 pt-14 sm:pt-20 border-t border-[#e6e7ea]"
      >
        <div
          className="sky-reveal flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12"
          data-delay="0"
        >
          <div>
            <div className="font-sans-tight text-[12px] uppercase tracking-[0.14em] text-[#2b8bf2] font-medium mb-2">
              FOUNDER-BUILT DEMOS
            </div>
            <h3
              className="font-serif-editorial text-[#14161c] m-0"
              style={{
                fontSize: 'clamp(30px, 3.3vw, 48px)',
                lineHeight: 1.0,
                letterSpacing: '-0.03em',
              }}
            >
              Explore the workflows before you buy
            </h3>
            <p className="mt-3 mb-0 font-sans-tight text-[15px] sm:text-[16px] text-[#7b7f8a] max-w-[600px] leading-[1.5]">
              These are self-built examples, not client results. Explore the approach,
              then we can check whether a similar workflow fits your business.
            </p>
          </div>
          <button
            type="button"
            onClick={onSelectService}
            className="self-start md:self-auto h-[46px] px-7 bg-[#2b8bf2] hover:bg-[#1f78dc] text-white font-sans-tight font-medium text-[15px] border-0 cursor-pointer transition-colors inline-flex items-center gap-2 shrink-0"
          >
            <span>Discuss my workflow</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Primary 2x2 Grid: 3 Business Workflow Demos + Card 6 Starter Offer Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#e6e7ea]">
          {WORKFLOW_DEMOS.map((proj, idx) => (
            <DemoCard key={proj.id} proj={proj} delay={idx * 65} />
          ))}

          {/* Card 6: First-Offer Summary */}
          <div
            data-delay="195"
            className="sky-reveal min-w-0 bg-[#f6f8fb] border-r border-b border-[#e6e7ea] p-5 sm:p-8 flex flex-col justify-between break-words"
          >
            <div>
              <div className="font-sans-tight text-[11px] uppercase tracking-[0.12em] text-[#2b8bf2] font-medium mb-4">
                START WITH ONE WORKFLOW
              </div>
              <h4 className="font-serif-editorial text-[26px] leading-[1.12] tracking-[-0.02em] text-[#14161c] m-0">
                One useful automation. A clear starting scope.
              </h4>
              <p className="mt-3 font-sans-tight text-[14.5px] text-[#7b7f8a] leading-[1.55]">
                Start with one enquiry or admin workflow: one trigger, one destination and
                agreed test cases. The recommended starter setup is{' '}
                <TornPriceTag price={formattedPrice} size="sm" />
                , with delivery targeted within five working days after scope, access
                and content are ready. Software and usage charges are separate.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#e6e7ea]">
              <button
                type="button"
                onClick={onSelectService}
                className="w-full h-[46px] bg-[#14161c] hover:bg-[#2b8bf2] text-white font-sans-tight text-[14.5px] font-medium border-0 cursor-pointer transition-colors flex items-center justify-center gap-2"
              >
                <span>Discuss my workflow</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Visually Separated: Other tools and experiments (AnnoteIQ & Wiseman) */}
        <div className="mt-12 sm:mt-14">
          <div className="font-sans-tight text-[12px] uppercase tracking-[0.14em] text-[#7b7f8a] font-medium mb-4">
            Other tools and experiments
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#e6e7ea]">
            {OTHER_TOOLS_EXPERIMENTS.map((proj, idx) => (
              <DemoCard key={proj.id} proj={proj} delay={idx * 65} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
