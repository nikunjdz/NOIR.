import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';

export function RedEnding() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.playsInline = true;
      (video as any).webkitPlaysInline = true;
      const tryPlay = () => {
        video.play().catch(() => {});
      };
      tryPlay();
      video.addEventListener('loadedmetadata', tryPlay);
      video.addEventListener('canplay', tryPlay);
      return () => {
        video.removeEventListener('loadedmetadata', tryPlay);
        video.removeEventListener('canplay', tryPlay);
      };
    }
  }, []);

  return (
    <section
      id="red-manifesto-section"
      className="relative min-h-screen w-full bg-[#FF0000] flex flex-col z-10 overflow-hidden"
    >
      {/* 1. Centered Content */}
      <div className="flex-1 flex flex-col items-center w-full pt-[60px] sm:pt-[100px] md:pt-[140px] lg:pt-[180px]">
        <div className="flex flex-col items-center w-full px-4 sm:px-8 text-center z-20 relative max-w-[900px] mx-auto">
          {/* a) Logo SVG -- white fill, 80x80, mb-12 with Motion reveal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mb-5 sm:mb-10"
          >
            <svg
              width="80"
              height="80"
              viewBox="0 0 120 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-12 h-12 sm:w-18 sm:h-18 md:w-20 md:h-20 drop-shadow-md mx-auto"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M60 120C26.8629 120 0 93.1371 0 60V0C22.5654 0 42.2213 12.4569 52.4662 30.8691C38.4788 34.2089 28.0787 46.7902 28.0787 61.8006V63.1443C28.0787 79.9648 41.7146 93.6006 58.5353 93.6006H59.8789L59.8785 61.8006C59.8785 79.3633 74.1159 93.6006 91.6787 93.6006L91.6787 61.8006C91.6787 44.2783 77.5071 30.0661 60 30.0008L60 0H62.5352C94.2722 0 120 25.7279 120 57.4648V60C120 93.1371 93.1371 120 60 120Z"
                fill="white"
              />
            </svg>
          </motion.div>

          {/* b) Mission statement */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="font-manrope text-white text-[13px] sm:text-[15px] md:text-[16px] h-auto w-full max-w-[440px] leading-[1.65] mb-[18px] sm:mb-[32px] uppercase tracking-wider mx-auto font-medium px-2"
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
            className="font-marck text-white text-[58px] sm:text-[88px] md:text-[115px] leading-none mb-[16px] sm:mb-[28px] select-none"
          >
            S.P.D
          </motion.div>

          {/* d) Two paragraphs (Title Case, font-light) */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="font-manrope text-white leading-[1.6] mb-8 sm:mb-16 md:mb-20 w-full flex flex-col items-center font-light px-3"
          >
            <p className="mb-[14px] sm:mb-[20px] text-[12px] sm:text-[14px] md:text-[15px] max-w-[440px] w-full text-center">
              I Was Exhausted By Software That Demanded More Effort Than It
              Actually Saved. That Is Why We Engineered An Autonomous Architecture
              That Operates Silently In The Background.
            </p>
            <p className="text-[12px] sm:text-[14px] md:text-[15px] max-w-[440px] w-full text-center">
              Your Business Should Serve Your Life, Not Consume It. Let Our
              Algorithms Handle The Heavy Lifting, So You Can Focus On The Vision.
            </p>
          </motion.div>
        </div>
      </div>

      {/* 2. Bottom Video with Red Gradient Blend & Attached Visual */}
      <div className="relative w-full shrink-0 overflow-hidden">
        {/* 100px gradient overlay at the top of the video fades from #FF0000 to transparent */}
        <div className="absolute top-0 left-0 w-full h-[80px] sm:h-[100px] bg-gradient-to-b from-[#FF0000] to-transparent z-10 pointer-events-none" />

        <div className="relative w-full max-w-4xl mx-auto flex flex-col items-center justify-center">
          {/* Cloudinary Video with Native Aspect Ratio */}
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            // @ts-ignore
            webkit-playsinline="true"
            poster="/create_things.png"
            className="w-full h-auto block object-contain mx-auto pointer-events-none"
          >
            <source
              src="https://res.cloudinary.com/daklr2whx/video/upload/v1778602552/track-video_2_s9lp53.mp4"
              type="video/mp4"
            />
            {/* Attached Graphic fallback */}
            <img
              src="/create_things.png"
              alt="Create the things you wish existed"
              className="w-full max-w-md h-auto block object-contain mx-auto py-8"
            />
          </video>
        </div>
      </div>
    </section>
  );
}

