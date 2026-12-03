import { type ReactNode, useEffect, useRef, useState } from 'react';

/* ── Accurate Monochrome Brand SVG Marks ─────────────────────────────────── */

function N8nMark({ className = 'w-7 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 34 22" fill="none" className={className} aria-hidden="true">
      {/* Node 1 & Node 2 along horizontal centerline */}
      <circle cx="4.5" cy="11" r="2.6" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="12.8" cy="11" r="2.6" stroke="currentColor" strokeWidth="2.2" />
      {/* Upper & Lower branch nodes */}
      <circle cx="28" cy="5.2" r="2.6" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="25.4" cy="16.8" r="2.6" stroke="currentColor" strokeWidth="2.2" />
      {/* Straight stem + rounded 90-degree elbows matching official n8n mark */}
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
      {/* Outer speech bubble centered cleanly around (12.2, 11.8) */}
      <path
        d="M12.2 3a8.8 8.8 0 0 0-7.62 13.2L3.4 20.6l4.52-1.16A8.8 8.8 0 1 0 12.2 3Z"
        stroke="currentColor"
        strokeWidth="1.95"
        strokeLinejoin="round"
      />
      {/* Phone receiver centered symmetrically inside the bubble */}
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

/** Exact Grok concentric crescent + bottom-left spike + top-right spike with inner slash */
function GrokMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      {/* Upper-left crescent (concentric r=7.6 / r=5.2 around (12,12)) + bottom-left outer spike */}
      <path d="M16.88 6.18A7.6 7.6 0 0 0 4.66 13.97c.35 1.15.18 2.35-.45 3.45L1.4 22.6l6.62-7.26A5.2 5.2 0 0 1 15.34 8.02l1.54-1.84Z" />
      {/* Lower-right crescent (concentric r=7.6 / r=5.2 around (12,12)) + top-right spike + inner needle */}
      <path d="M22.6 1.4L8.2 15.4l8.21-6.16a5.2 5.2 0 0 1-7.39 7.02l-1.38 1.96A7.6 7.6 0 0 0 19.6 12c0-1.44-.41-2.83-1.16-4.03.52-1.85 1.95-4.05 4.16-6.57Z" />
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

function AnnoteIQMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M3 3.5A1.5 1.5 0 0 1 4.5 2h15A1.5 1.5 0 0 1 21 3.5v13a1.5 1.5 0 0 1-1.5 1.5H9.6l-4.2 3.5V18H4.5A1.5 1.5 0 0 1 3 16.5v-13Zm7.8 9.2 5.4-5.4-1.4-1.4-4 4-1.9-1.9-1.4 1.4 3.3 3.3Z" />
    </svg>
  );
}

function WisemanMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 4.5C6.5 4.5 2.4 8.2 1.2 12c1.2 3.8 5.3 7.5 10.8 7.5s9.6-3.7 10.8-7.5C21.6 8.2 17.5 4.5 12 4.5Zm0 11.2a3.7 3.7 0 1 1 0-7.4 3.7 3.7 0 0 1 0 7.4Z" />
    </svg>
  );
}

export function IntroAndLogos() {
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
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const stackBadges = [
    { id: 'n8n', bg: '#fff1f4', color: '#EA4B71', title: 'n8n', Icon: N8nMark },
    { id: 'wa', bg: '#ecfdf3', color: '#25D366', title: 'WhatsApp', Icon: WhatsAppMark },
    { id: 'gem', bg: '#eef4ff', color: '#4285F4', title: 'Gemini', Icon: GeminiMark },
    { id: 'grok', bg: '#f4f4f6', color: '#14161c', title: 'Grok', Icon: GrokMark },
  ];

  const techLogos: {
    id: string;
    name: string;
    Icon?: ({ className }: { className?: string }) => ReactNode;
    href?: string;
    serif?: boolean;
    wordmarkOnly?: boolean;
  }[] = [
    // Row 1 — Core Automation & Messaging Stack
    { id: 'n8n', name: 'n8n', Icon: N8nMark },
    { id: 'gemini', name: 'Gemini', Icon: GeminiMark },
    { id: 'whatsapp', name: 'WhatsApp', Icon: WhatsAppMark },
    { id: 'manychat', name: 'ManyChat', Icon: ManyChatMark },
    { id: 'cal', name: 'Cal.com', wordmarkOnly: true },
    // Row 2 — Runtime, Models & Shipped NOIR Apps
    { id: 'grok', name: 'Grok', Icon: GrokMark },
    { id: 'vercel', name: 'Vercel', Icon: VercelMark },
    { id: 'nextjs', name: 'Next.js', Icon: NextJsMark },
    {
      id: 'annoteiq',
      name: 'AnnoteIQ',
      Icon: AnnoteIQMark,
      href: 'https://annoteiq.vercel.app/landing.html',
    },
    {
      id: 'wiseman',
      name: 'Wiseman',
      Icon: WisemanMark,
      href: 'https://wiseman-bot.vercel.app/',
      serif: true,
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="intro-section"
      className="w-full pt-14 sm:pt-20 bg-white"
    >
      {/* Centred stack-badge row with fading hairlines */}
      <div className="w-full flex items-center justify-center px-4 sm:px-8 mb-8 sm:mb-10">
        <div
          className="hidden sm:block flex-1 h-[1px] max-w-[340px]"
          style={{ background: 'linear-gradient(to left, #e6e7ea, transparent)' }}
        />
        <div className="flex items-center gap-3.5 px-4 sm:px-6 shrink-0">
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
          <span className="w-[1px] h-[16px] bg-[#e6e7ea] inline-block" />
          <span className="font-sans-tight text-[15px] sm:text-[17px] text-[#7b7f8a]">
            NOIR Automation Systems &bull; Series 2026
          </span>
        </div>
        <div
          className="hidden sm:block flex-1 h-[1px] max-w-[340px]"
          style={{ background: 'linear-gradient(to right, #e6e7ea, transparent)' }}
        />
      </div>

      {/* Serif Headline with masked line reveal */}
      <div className="px-4 sm:px-8 text-center mb-14 sm:mb-20">
        <h1
          id="hero-headline"
          className="font-serif-editorial text-[#14161c] m-0 mx-auto"
          style={{
            fontSize: 'clamp(40px, 4.7vw, 68px)',
            lineHeight: 0.92,
            letterSpacing: '-0.045em',
          }}
        >
          <span className="line-mask">
            <span className={`line-mask-inner ${visible ? 'is-visible' : ''}`}>
              Future Forward
            </span>
          </span>
          <span className="line-mask">
            <span
              className={`line-mask-inner ${visible ? 'is-visible' : ''}`}
              style={{ transitionDelay: '90ms' }}
            >
              Automation Systems
            </span>
          </span>
        </h1>
        <p className="mt-5 mx-auto max-w-[540px] text-[15.5px] sm:text-[16px] text-[#7b7f8a] leading-[1.5]">
          NOIR builds self-operating business infrastructure. We merge n8n workflows,
          high-converting AI ads, and 3D digital platforms to scale operations silently.
        </p>
      </div>

      {/* Clean Minimal White Technology Stack Section (2 balanced rows) */}
      <div className="w-full bg-white border-y border-[#e6e7ea] py-12 sm:py-16 px-4 sm:px-8 lg:px-14">
        <div className="max-w-[980px] mx-auto text-center">
          <div className="font-sans-tight font-semibold text-[12px] tracking-[0.18em] uppercase text-[#14161c] mb-3">
            OUR AUTOMATION TECH STACK
          </div>
          <p className="font-sans-tight text-[15px] sm:text-[16px] text-[#7b7f8a] max-w-[580px] mx-auto leading-[1.5] mb-10 sm:mb-12 mt-0">
            Integrating AI, automation and business infrastructure to build scalable
            solutions that deliver real results.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-9 gap-x-8 sm:gap-x-12 items-center justify-items-center">
            {techLogos.map(({ id, name, Icon, href, serif, wordmarkOnly }) => {
              const inner = (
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
                        : serif
                        ? 'font-serif-editorial text-[21px] tracking-[-0.03em]'
                        : 'font-sans-tight font-semibold text-[19px] tracking-[-0.03em]'
                    } leading-none`}
                  >
                    {name}
                  </span>
                </span>
              );

              if (href) {
                return (
                  <a
                    key={id}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`${name} — Live Product`}
                    className="group no-underline py-1 px-2 cursor-pointer"
                  >
                    {inner}
                  </a>
                );
              }

              return (
                <div key={id} className="group py-1 px-2 cursor-default">
                  {inner}
                </div>
              );
            })}
          </div>

          <p className="mt-10 sm:mt-12 mb-0 font-sans-tight text-[11.5px] sm:text-[12px] text-[#9ca0ab] max-w-[660px] mx-auto leading-relaxed">
            All trademarks and logos belong to their respective owners. We are an
            independent automation service provider and are not affiliated with or
            endorsed by these brands.
          </p>
        </div>
      </div>
    </section>
  );
}
