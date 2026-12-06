import { type ReactNode, useEffect, useRef, useState } from 'react';

/* ── Accurate Monochrome Brand SVG Marks ─────────────────────────────────── */

function N8nMark({ className = 'w-7 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 34 22" fill="none" className={className} aria-hidden="true">
      <circle cx="4.5" cy="11" r="2.6" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="12.8" cy="11" r="2.6" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="28" cy="5.2" r="2.6" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="25.4" cy="16.8" r="2.6" stroke="currentColor" strokeWidth="2.2" />
      <path
        d="M7.1 11H10.2M15.4 11H17.2C18.6 11 19.5 10.1 19.5 8.7V7.5C19.5 6.1 20.4 5.2 21.8 5.2H25.4M15.4 11H17.2C18.6 11 19.5 11.9 19.5 13.3V14.5C19.5 15.9 20.4 16.8 21.8 16.8H22.8"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GeminiMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 1.5C12.4 7.5 16.5 11.6 22.5 12C16.5 12.4 12.4 16.5 12 22.5C11.6 16.5 7.5 12.4 1.5 12C7.5 11.6 11.6 7.5 12 1.5Z" />
    </svg>
  );
}

function WhatsAppMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12.2 3a8.8 8.8 0 0 0-7.62 13.2L3.4 20.6l4.52-1.16A8.8 8.8 0 1 0 12.2 3Z"
        stroke="currentColor"
        strokeWidth="1.95"
        strokeLinejoin="round"
      />
      <path
        d="M9.7 8.15c-.22-.42-.44-.43-.64-.44h-.46c-.2 0-.52.08-.78.36-.26.28-.96.94-.96 2.26 0 1.32.96 2.6 1.1 2.78.14.18 1.86 2.94 4.56 4.02 2.24.9 2.7.72 3.18.67.48-.05 1.56-.64 1.78-1.26.22-.62.22-1.15.15-1.26-.07-.11-.25-.18-.52-.31-.27-.13-1.56-.77-1.8-.86-.24-.09-.42-.13-.6.13-.18.26-.69.86-.85 1.04-.16.18-.32.2-.58.07-.26-.13-1.12-.41-2.13-1.32-.79-.7-1.32-1.56-1.48-1.82-.15-.26-.02-.4.11-.53.12-.12.26-.3.39-.45.13-.15.17-.26.26-.44.09-.18.04-.33-.02-.46-.07-.13-.59-1.41-.82-1.92Z"
        fill="currentColor"
        transform="translate(0.25, -0.65)"
      />
    </svg>
  );
}

/** Real ManyChat bold geometric "m" mark */
function ManyChatMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M2.2 5.2h9.2v13.6H7.9V9.3H5.7v9.5H2.2V5.2Z" />
      <path d="M11.1 18.8l2-8.2c.9-3.6 2.8-6.4 5.6-6.4 2.3 0 3.4 2 2.9 6.2l-1.1 8.4h-4.7l1.2-7.8c.2-1.4 0-2.1-.5-2.1-.6 0-1.4 1.6-2.2 5.2l-1 4.7h-2.2Z" />
    </svg>
  );
}

/** Groq fast-inference mark */
function GroqMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="8.2" stroke="currentColor" strokeWidth="2.3" />
      <path
        d="M12 8.2V12l3.2 2"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function VercelMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 21" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 1.5L22.5 19.5H1.5L12 1.5Z" />
    </svg>
  );
}

function NextJsMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.9" />
      <path
        d="M8.8 15.8V8.3l8.6 10.7M15.2 8.3v4.8"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface HeroIntroProps {
  onContactClick: () => void;
  onExploreDemos: () => void;
  className?: string;
}

export function HeroIntroCopy({ onContactClick, onExploreDemos, className = '' }: HeroIntroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const stackBadges = [
    { id: 'n8n', bg: '#fff1f4', color: '#EA4B71', title: 'n8n', Icon: N8nMark },
    { id: 'wa', bg: '#ecfdf3', color: '#25D366', title: 'WhatsApp', Icon: WhatsAppMark },
    { id: 'gem', bg: '#eef4ff', color: '#4285F4', title: 'Gemini', Icon: GeminiMark },
    { id: 'groq', bg: '#fff3ef', color: '#F55036', title: 'Groq', Icon: GroqMark },
  ];

  return (
    <section
      ref={sectionRef}
      id="intro-section"
      className={`w-full pt-24 pb-10 min-[860px]:pt-16 min-[860px]:pb-16 bg-white ${className}`}
    >
      {/* Centred stack-badge row with fading hairlines */}
      <div className="w-full flex items-center justify-center px-4 sm:px-8 mb-7 sm:mb-9">
        <div
          className="hidden sm:block flex-1 h-[1px] max-w-[340px]"
          style={{ background: 'linear-gradient(to left, #e6e7ea, transparent)' }}
        />
        <div className="flex items-center gap-2.5 sm:gap-3.5 px-2 sm:px-6 max-w-full min-w-0 flex-wrap justify-center">
          <div className="flex items-center -space-x-1.5">
            {stackBadges.map((b, i) => (
              <span
                key={b.id}
                title={b.title}
                className="avatar-pop w-[24px] h-[24px] rounded-full ring-2 ring-white border border-[#e6e7ea] inline-flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: b.bg,
                  color: b.color,
                  animationDelay: `${i * 90}ms`,
                }}
              >
                <b.Icon className="w-3.5 h-3.5" />
              </span>
            ))}
          </div>
          <span className="hidden sm:inline-block w-[1px] h-[16px] bg-[#e6e7ea]" />
          <span className="font-sans-tight text-[12px] sm:text-[13px] tracking-[0.12em] uppercase text-[#7b7f8a] text-center">
            NOIR &middot; AI AUTOMATION AGENCY &middot; UDAIPUR, INDIA
          </span>
        </div>
        <div
          className="hidden sm:block flex-1 h-[1px] max-w-[340px]"
          style={{ background: 'linear-gradient(to right, #e6e7ea, transparent)' }}
        />
      </div>

      {/* Serif Headline + Explanation + Primary/Secondary CTAs + Supporting Line */}
      <div className="px-4 sm:px-8 text-center">
        <h1
          id="hero-headline"
          className="font-serif-editorial text-[#14161c] m-0 mx-auto break-words"
          style={{
            fontSize: 'clamp(31px, 5vw, 68px)',
            lineHeight: 0.96,
            letterSpacing: '-0.04em',
          }}
        >
          <span className="line-mask">
            <span className={`line-mask-inner ${visible ? 'is-visible' : ''}`}>
              Automate the admin
            </span>
          </span>
          <span className="line-mask">
            <span
              className={`line-mask-inner ${visible ? 'is-visible' : ''}`}
              style={{ transitionDelay: '90ms' }}
            >
              that slows your business down.
            </span>
          </span>
        </h1>

        <p className="mt-5 mx-auto max-w-[600px] text-[15.5px] sm:text-[16.5px] text-[#7b7f8a] leading-[1.55]">
          Noir builds AI-assisted workflows that connect your tools, organise incoming
          enquiries and reduce repetitive follow-up and data entry. Start with one
          clearly scoped workflow before investing in a larger system.
        </p>

        {/* Primary CTA + Secondary Link to Demos */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-5 sm:gap-7">
          <button
            type="button"
            onClick={onContactClick}
            className="h-[48px] px-7 bg-[#2b8bf2] hover:bg-[#1f78dc] text-white font-sans-tight font-medium text-[15px] tracking-[-0.01em] border-0 cursor-pointer transition-colors"
          >
            Discuss my workflow
          </button>

          <button
            type="button"
            onClick={onExploreDemos}
            className="bg-transparent border-0 p-0 text-[#14161c] hover:text-[#2b8bf2] font-sans-tight font-medium text-[15px] underline underline-offset-4 cursor-pointer transition-colors"
          >
            Explore the demos
          </button>
        </div>

        {/* Supporting founder line */}
        <p className="mt-5 mb-0 mx-auto max-w-[540px] font-sans-tight text-[13px] sm:text-[13.5px] text-[#7b7f8a]">
          Built directly with Nikunj Tanwar, founder of Noir. Clear scope, testing
          and handover before you take over.
        </p>
      </div>
    </section>
  );
}

export function TechStackStrip({ className = '' }: { className?: string }) {
  const techLogos: {
    id: string;
    name: string;
    Icon?: ({ className }: { className?: string }) => ReactNode;
    wordmarkOnly?: boolean;
  }[] = [
    // Row 1 — Automation & Messaging
    { id: 'n8n', name: 'n8n', Icon: N8nMark },
    { id: 'gemini', name: 'Gemini', Icon: GeminiMark },
    { id: 'whatsapp', name: 'WhatsApp', Icon: WhatsAppMark },
    { id: 'manychat', name: 'ManyChat', Icon: ManyChatMark },
    // Row 2 — Scheduling, Models & Runtime
    { id: 'cal', name: 'Cal.com', wordmarkOnly: true },
    { id: 'groq', name: 'Groq', Icon: GroqMark },
    { id: 'vercel', name: 'Vercel', Icon: VercelMark },
    { id: 'nextjs', name: 'Next.js', Icon: NextJsMark },
  ];

  return (
    <div
      className={`w-full bg-white border-y border-[#e6e7ea] py-12 sm:py-16 px-4 sm:px-8 lg:px-14 ${className}`}
    >
      <div className="max-w-[920px] mx-auto text-center">
        <div className="font-sans-tight font-semibold text-[12px] tracking-[0.18em] uppercase text-[#14161c] mb-3">
          BUILT AROUND THE TOOLS YOU USE
        </div>
        <p className="font-sans-tight text-[15px] sm:text-[16px] text-[#7b7f8a] max-w-[600px] mx-auto leading-[1.5] mb-10 sm:mb-12 mt-0">
          Your workflow comes first. I choose the automation tools and integrations
          around the task, your existing software and your budget.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-9 gap-x-8 sm:gap-x-12 items-center justify-items-center">
          {techLogos.map(({ id, name, Icon, wordmarkOnly }) => (
            <div key={id} className="group py-1 px-2 cursor-default">
              <span className="inline-flex items-center justify-center gap-2.5 text-[#525661] group-hover:text-[#14161c] transition-all duration-200 group-hover:-translate-y-0.5 select-none">
                {Icon && (
                  <Icon
                    className={
                      id === 'n8n'
                        ? 'h-[19px] w-auto shrink-0'
                        : 'w-[21px] h-[21px] shrink-0'
                    }
                  />
                )}
                <span
                  className={`${
                    wordmarkOnly
                      ? 'font-sans-tight font-bold text-[22px] tracking-[-0.04em]'
                      : 'font-sans-tight font-semibold text-[19px] tracking-[-0.03em]'
                  } leading-none`}
                >
                  {name}
                </span>
              </span>
            </div>
          ))}
        </div>

        <p className="mt-10 sm:mt-12 mb-0 font-sans-tight text-[11.5px] sm:text-[12px] text-[#9ca0ab] max-w-[660px] mx-auto leading-relaxed">
          Product names and logos belong to their respective owners. Noir is an
          independent service provider, not a partner or endorsed representative of
          these brands.
        </p>
      </div>
    </div>
  );
}
