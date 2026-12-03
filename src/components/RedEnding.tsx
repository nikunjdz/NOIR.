import { motion } from 'motion/react';

export function RedEnding() {
  return (
    <section
      id="red-manifesto-section"
      className="relative min-h-screen w-full bg-[#050507] flex flex-col justify-center items-center z-10 overflow-hidden border-t border-white/10 py-20 sm:py-28 px-4 sm:px-8"
    >
      {/* Ambient iridescent studio glow behind smoked-glass slab */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[540px] rounded-full opacity-25 blur-[140px]"
        style={{
          background:
            'radial-gradient(circle at 40% 40%, rgba(185, 171, 255, 0.42) 0%, rgba(54, 214, 126, 0.14) 48%, transparent 75%)',
        }}
      />

      {/* Centered Smoked-Glass Manifesto Slab */}
      <div className="smoked-glass-card rounded-[24px] w-full max-w-[820px] mx-auto px-6 sm:px-14 py-14 sm:py-20 flex flex-col items-center text-center z-20 relative">
        {/* a) Logo SVG -- white fill, 80x80 with Motion reveal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 sm:mb-10"
        >
          <svg
            width="80"
            height="80"
            viewBox="0 0 120 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-12 h-12 sm:w-18 sm:h-18 md:w-20 md:h-20 drop-shadow-[0_0_24px_rgba(185,171,255,0.28)] mx-auto"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M60 120C26.8629 120 0 93.1371 0 60V0C22.5654 0 42.2213 12.4569 52.4662 30.8691C38.4788 34.2089 28.0787 46.7902 28.0787 61.8006V63.1443C28.0787 79.9648 41.7146 93.6006 58.5353 93.6006H59.8789L59.8785 61.8006C59.8785 79.3633 74.1159 93.6006 91.6787 93.6006L91.6787 61.8006C91.6787 44.2783 77.5071 30.0661 60 30.0008L60 0H62.5352C94.2722 0 120 25.7279 120 57.4648V60C120 93.1371 93.1371 120 60 120Z"
              fill="url(#noirGlassLogoGrad)"
            />
            <defs>
              <linearGradient id="noirGlassLogoGrad" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
                <stop stopColor="#f4f4f6" />
                <stop offset="1" stopColor="#bdbdc3" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>

        {/* b) Mission statement */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="font-inter text-[#dcdce0] text-[13px] sm:text-[15px] md:text-[16px] w-full max-w-[480px] leading-[1.68] mb-[18px] sm:mb-[30px] uppercase tracking-[0.14em] mx-auto font-medium px-2"
        >
          We built this platform with a single purpose to eliminate operational
          chaos and restore balance to your daily business routine
        </motion.p>

        {/* c) Cursive signature */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="font-marck glass-headline-gradient text-[58px] sm:text-[88px] md:text-[112px] leading-none mb-[16px] sm:mb-[28px] select-none"
        >
          N.J.O
        </motion.div>

        {/* d) Two paragraphs (Title Case, font-light) */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="font-inter text-white/60 leading-[1.7] w-full flex flex-col items-center font-normal px-3"
        >
          <p className="mb-[14px] sm:mb-[20px] text-[12px] sm:text-[14px] md:text-[15px] max-w-[460px] w-full text-center">
            I Was Exhausted By Software That Demanded More Effort Than It
            Actually Saved. That Is Why We Engineered An Autonomous Architecture
            That Operates Silently In The Background.
          </p>
          <p className="text-[12px] sm:text-[14px] md:text-[15px] max-w-[460px] w-full text-center">
            Your Business Should Serve Your Life, Not Consume It. Let Our
            Algorithms Handle The Heavy Lifting, So You Can Focus On The Vision.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
