import { useEffect, useRef, useState } from 'react';
import { SCROLL_BEATS, VIDEO_SRC } from '../data';
import { CornerTopLeft, CornerTopRight, CornerBottomLeft, CornerBottomRight } from './Svgs';
import { Zap, Activity, Cpu, Sparkles } from 'lucide-react';

export function ScrollVideoSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [progress, setProgress] = useState(0);
  const [activeBeatIndex, setActiveBeatIndex] = useState(0);
  const isSeekingRef = useRef(false);

  // Smooth lerp for buttery 60fps animations
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoaded = () => {
      video.play().catch(() => {});
    };

    const handleSeeked = () => {
      isSeekingRef.current = false;
    };

    video.addEventListener('loadeddata', handleLoaded);
    video.addEventListener('canplay', handleLoaded);
    video.addEventListener('seeked', handleSeeked);

    if (video.readyState >= 2) {
      handleLoaded();
    }

    return () => {
      video.removeEventListener('loadeddata', handleLoaded);
      video.removeEventListener('canplay', handleLoaded);
      video.removeEventListener('seeked', handleSeeked);
    };
  }, []);

  useEffect(() => {
    let animId: number;

    const onScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalScroll = rect.height - window.innerHeight;
      if (totalScroll <= 0) return;

      const raw = Math.max(0, Math.min(1, -rect.top / totalScroll));
      targetProgressRef.current = raw;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const loop = () => {
      // Damped lerp for silky response (0.12 factor)
      currentProgressRef.current +=
        (targetProgressRef.current - currentProgressRef.current) * 0.12;

      const p = currentProgressRef.current;
      setProgress(p);

      const beatIdx = Math.min(
        SCROLL_BEATS.length - 1,
        Math.floor(p * SCROLL_BEATS.length)
      );
      setActiveBeatIndex(beatIdx);

      // Throttled seeking for jitter-free video scrubbing
      const video = videoRef.current;
      if (video && video.duration && !isSeekingRef.current) {
        const targetTime = p * video.duration;
        if (Math.abs(video.currentTime - targetTime) > 0.03) {
          isSeekingRef.current = true;
          video.currentTime = targetTime;
        }
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(animId);
    };
  }, []);

  // Calculate 3D Pop-up Scale & Corner Radius for the Video Window
  // Pop-up curve: grows from scale 0.92 to 1.0 on scroll entry
  const entryProgress = Math.min(1, progress / 0.15);
  const exitProgress = Math.max(0, (progress - 0.88) / 0.12);

  const videoScale = 0.93 + entryProgress * 0.07 - exitProgress * 0.04;
  const videoRadius = Math.max(0, (1 - entryProgress) * 28 + exitProgress * 24);
  const videoShadowOpacity = (1 - entryProgress * 0.7) * 0.25;

  // Calculate slide style for clean floating transition
  const getBeatStyle = (index: number) => {
    const span = 1 / SCROLL_BEATS.length;
    const start = index * span;
    const end = (index + 1) * span;
    const mid = (start + end) / 2;

    const dist = Math.abs(progress - mid);
    const maxDist = span * 0.52;
    const opacity = Math.max(0, Math.min(1, 1 - dist / maxDist));
    const translateY = (progress - mid) * 36;
    const scale = 0.96 + opacity * 0.04;

    return {
      opacity: Math.pow(opacity, 1.4),
      transform: `translateY(${translateY.toFixed(1)}px) scale(${scale.toFixed(3)})`,
      pointerEvents: opacity > 0.45 ? ('auto' as const) : ('none' as const),
    };
  };

  return (
    <section
      ref={containerRef}
      id="scroll-video-engine"
      className="relative w-full bg-white text-black"
      style={{ height: '300vh' }}
    >
      {/* Sticky Fullscreen Frame */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center bg-white z-10 p-2 sm:p-4 md:p-6">
        {/* 3D Pop-up Video Window Container */}
        <div
          className="relative w-full h-full overflow-hidden transition-transform duration-75 ease-out bg-white"
          style={{
            transform: `scale(${videoScale.toFixed(4)})`,
            borderRadius: `${videoRadius.toFixed(1)}px`,
            boxShadow: `0 25px 80px rgba(0, 0, 0, ${videoShadowOpacity.toFixed(3)})`,
          }}
        >
          {/* Glitch Video Element */}
          <video
            ref={videoRef}
            src={VIDEO_SRC}
            muted
            playsInline
            autoPlay
            loop
            preload="auto"
            poster="/gpttt_aligned_to_bg1.png"
            className="w-full h-full object-cover object-center block transition-all duration-300 filter contrast-[1.04] brightness-[1.01]"
          />

          {/* Clean ambient vignette to frame the subject smoothly */}
          <div className="absolute inset-0 bg-gradient-to-t from-white/20 via-transparent to-white/30 pointer-events-none" />
        </div>

        {/* Minimal Floating Top Telemetry Bar */}
        <div className="absolute top-6 sm:top-8 left-6 right-6 sm:left-12 sm:right-12 z-30 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-2.5 font-mono text-[0.65rem] sm:text-xs tracking-widest text-black bg-white/90 backdrop-blur-xl px-3.5 py-1.5 rounded-full border border-black/10 shadow-md">
            <span className="w-2 h-2 rounded-full bg-black animate-pulse" />
            <span className="font-bold">SYSTEM SCROLL</span>
            <span className="text-zinc-400">/</span>
            <span className="text-zinc-800 font-semibold">{(progress * 100).toFixed(0)}%</span>
          </div>

          <div className="hidden sm:flex items-center gap-2.5 font-mono text-xs text-zinc-700 bg-white/90 backdrop-blur-xl px-4 py-1.5 rounded-full border border-black/10 shadow-md">
            <Cpu className="w-3.5 h-3.5 text-black" />
            <span>NOIR // AUTONOMOUS MATRIX</span>
          </div>
        </div>

        {/* Floating Minimal 3D Kinetic Text Overlays */}
        <div className="relative z-30 w-full max-w-4xl px-4 sm:px-8 flex flex-col items-center justify-center pointer-events-none">
          {SCROLL_BEATS.map((beat, idx) => {
            const style = getBeatStyle(idx);

            return (
              <div
                key={beat.id}
                className="absolute left-4 right-4 sm:left-auto sm:right-auto sm:w-[460px] md:w-[540px] transition-all duration-150 ease-out mx-auto pointer-events-auto"
                style={style}
              >
                <div className="relative bg-white/92 backdrop-blur-2xl border border-black/15 p-6 sm:p-8 rounded-sm shadow-[0_20px_50px_rgba(0,0,0,0.12)]">
                  {/* Four Corner Brackets */}
                  <div className="absolute top-0 left-0 text-black">
                    <CornerTopLeft style={{ width: '14px', height: '14px' }} />
                  </div>
                  <div className="absolute top-0 right-0 text-black">
                    <CornerTopRight style={{ width: '14px', height: '14px' }} />
                  </div>
                  <div className="absolute bottom-0 left-0 text-black">
                    <CornerBottomLeft style={{ width: '14px', height: '14px' }} />
                  </div>
                  <div className="absolute bottom-0 right-0 text-black">
                    <CornerBottomRight style={{ width: '14px', height: '14px' }} />
                  </div>

                  {/* System Tag */}
                  <div className="font-mono text-[0.65rem] sm:text-xs text-black font-bold uppercase tracking-widest mb-2 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-black rounded-full" />
                    <span>{beat.tag}</span>
                  </div>

                  {/* Headline */}
                  <h2 className="font-orbitron font-extrabold text-base sm:text-xl md:text-2xl text-black uppercase tracking-wide leading-tight">
                    {beat.headline}
                  </h2>

                  {/* Subtext */}
                  <p className="mt-2.5 font-jakarta text-zinc-700 text-xs sm:text-sm leading-relaxed">
                    {beat.subtext}
                  </p>

                  {/* Metric Pill */}
                  {beat.metric && (
                    <div className="mt-4 pt-3.5 border-t border-black/10 flex items-center justify-between font-mono text-[0.65rem] sm:text-xs text-zinc-900">
                      <div className="flex items-center gap-2">
                        <Zap className="w-3.5 h-3.5 text-black" />
                        <span className="font-bold text-black">{beat.metric}</span>
                      </div>
                      <span className="text-[0.65rem] text-zinc-500 uppercase tracking-widest">
                        REAL-TIME METRIC
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Minimal Bottom Indicators */}
        <div className="absolute bottom-6 sm:bottom-8 left-6 right-6 sm:left-12 sm:right-12 z-30 flex items-center justify-between pointer-events-none font-mono text-[0.65rem] sm:text-xs text-zinc-700">
          <div className="flex items-center gap-2 bg-white/90 backdrop-blur-xl px-3.5 py-1.5 rounded-full border border-black/10 shadow-md">
            <Activity className="w-3.5 h-3.5 text-black" />
            <span>FRAME SYNC: 60FPS</span>
          </div>

          <div className="flex items-center gap-2 bg-white/90 backdrop-blur-xl px-3.5 py-2 rounded-full border border-black/10 shadow-md">
            {SCROLL_BEATS.map((_, i) => (
              <div
                key={i}
                className={`transition-all duration-300 rounded-full ${
                  i === activeBeatIndex
                    ? 'w-4 h-1.5 bg-black'
                    : 'w-1.5 h-1.5 bg-zinc-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
