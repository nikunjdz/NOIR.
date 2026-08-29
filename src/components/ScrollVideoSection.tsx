import { useEffect, useRef, useState, useCallback } from 'react';
import { SCROLL_BEATS, VIDEO_SRC } from '../data';
import { CornerTopLeft, CornerTopRight, CornerBottomLeft, CornerBottomRight } from './Svgs';
import { Zap, Activity, Cpu } from 'lucide-react';

export function ScrollVideoSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [progress, setProgress] = useState(0);
  const [activeBeatIndex, setActiveBeatIndex] = useState(0);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const isSeekingRef = useRef(false);
  const seekTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Cached frame buffer for instantaneous 0ms bidirectional (up & down) scrubbing
  const framesCacheRef = useRef<ImageBitmap[]>([]);
  const isCachingDoneRef = useRef(false);

  // Draw image or video with crisp object-cover centering
  const renderFrame = useCallback((source: CanvasImageSource) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    if (canvasWidth === 0 || canvasHeight === 0) return;

    const sourceWidth = (source as any).width || (source as any).videoWidth;
    const sourceHeight = (source as any).height || (source as any).videoHeight;
    if (!sourceWidth || !sourceHeight) return;

    const hRatio = canvasWidth / sourceWidth;
    const vRatio = canvasHeight / sourceHeight;
    const ratio = Math.max(hRatio, vRatio);

    const drawWidth = sourceWidth * ratio;
    const drawHeight = sourceHeight * ratio;
    const shiftX = (canvasWidth - drawWidth) / 2;
    const shiftY = (canvasHeight - drawHeight) / 2;

    ctx.drawImage(source, 0, 0, sourceWidth, sourceHeight, shiftX, shiftY, drawWidth, drawHeight);
  }, []);

  // Update canvas internal buffer size matching client display with High-DPI support
  const updateCanvasDimensions = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(rect.width * dpr);
    const targetH = Math.round(rect.height * dpr);

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
  }, []);

  // Background frame pre-decoder for desktop / high-performance devices
  useEffect(() => {
    let isMounted = true;
    const offscreenVideo = document.createElement('video');
    offscreenVideo.src = VIDEO_SRC;
    offscreenVideo.muted = true;
    offscreenVideo.playsInline = true;
    offscreenVideo.preload = 'auto';

    // Only run intensive background bitmap pre-decoding on non-mobile devices to save mobile battery and memory
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || window.innerWidth < 768;
    if (isMobile) {
      // On mobile, direct hardware-accelerated <video> seek & render is far superior and zero-crash
      return;
    }

    const TOTAL_SAMPLES = 50;
    const cachedBitmaps: ImageBitmap[] = [];

    const captureFrames = async () => {
      if (!isMounted || !offscreenVideo.duration) return;
      const duration = offscreenVideo.duration;

      for (let i = 0; i < TOTAL_SAMPLES; i++) {
        if (!isMounted) break;
        const targetTime = (i / (TOTAL_SAMPLES - 1)) * (duration - 0.05);

        await new Promise<void>((resolve) => {
          const onSeeked = () => {
            offscreenVideo.removeEventListener('seeked', onSeeked);
            resolve();
          };
          offscreenVideo.addEventListener('seeked', onSeeked);
          offscreenVideo.currentTime = targetTime;
        });

        if ('createImageBitmap' in window && offscreenVideo.videoWidth > 0) {
          try {
            const bitmap = await createImageBitmap(offscreenVideo);
            cachedBitmaps.push(bitmap);
          } catch {
            // fallback
          }
        }
      }

      if (isMounted && cachedBitmaps.length > 5) {
        framesCacheRef.current = cachedBitmaps;
        isCachingDoneRef.current = true;
      }
    };

    offscreenVideo.addEventListener('loadeddata', () => {
      captureFrames().catch(() => {});
    });

    return () => {
      isMounted = false;
      offscreenVideo.src = '';
    };
  }, []);

  // Initialize main video element for hardware-accelerated playback & scrubbing
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.pause();

    const handleLoaded = () => {
      setIsVideoLoaded(true);
      updateCanvasDimensions();
      if (video.currentTime === 0 && video.duration) {
        try {
          video.currentTime = 0.01;
        } catch {}
      }
      renderFrame(video);
    };

    const handleSeeked = () => {
      isSeekingRef.current = false;
      renderFrame(video);
      if (seekTimeoutRef.current) {
        clearTimeout(seekTimeoutRef.current);
        seekTimeoutRef.current = null;
      }
    };

    video.addEventListener('loadedmetadata', handleLoaded);
    video.addEventListener('loadeddata', handleLoaded);
    video.addEventListener('canplay', handleLoaded);
    video.addEventListener('seeked', handleSeeked);

    if (video.readyState >= 2) {
      handleLoaded();
    }

    return () => {
      video.removeEventListener('loadedmetadata', handleLoaded);
      video.removeEventListener('loadeddata', handleLoaded);
      video.removeEventListener('canplay', handleLoaded);
      video.removeEventListener('seeked', handleSeeked);
      if (seekTimeoutRef.current) clearTimeout(seekTimeoutRef.current);
    };
  }, [renderFrame, updateCanvasDimensions]);

  // Main 60FPS Render & Smooth Scrubbing Loop (Equal Velocity Up & Down)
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
    window.addEventListener('resize', () => {
      onScroll();
      updateCanvasDimensions();
    }, { passive: true });

    onScroll();
    updateCanvasDimensions();

    const loop = () => {
      // Symmetrical damped interpolation (0.1 factor) for silky response
      const diff = targetProgressRef.current - currentProgressRef.current;
      currentProgressRef.current += diff * 0.1;

      const p = Math.max(0, Math.min(1, currentProgressRef.current));
      setProgress(p);

      const beatIdx = Math.min(
        SCROLL_BEATS.length - 1,
        Math.max(0, Math.floor(p * SCROLL_BEATS.length))
      );
      setActiveBeatIndex(beatIdx);

      // 1. Instant Blit from Pre-cached Frames Buffer if available
      const cache = framesCacheRef.current;
      if (cache.length > 0) {
        const frameIndex = Math.min(cache.length - 1, Math.max(0, Math.floor(p * cache.length)));
        const frame = cache[frameIndex];
        if (frame) {
          renderFrame(frame);
        }
      }

      // 2. Continuous Hardware-Accelerated Video Seek Sync (Mobile & Fallback)
      const video = videoRef.current;
      if (video && video.duration && !isSeekingRef.current && video.readyState >= 1) {
        const targetTime = Math.max(0.01, Math.min(video.duration - 0.05, p * video.duration));
        if (Math.abs(video.currentTime - targetTime) > 0.025) {
          isSeekingRef.current = true;
          if ('fastSeek' in video && typeof (video as any).fastSeek === 'function') {
            (video as any).fastSeek(targetTime);
          } else {
            video.currentTime = targetTime;
          }
          if (seekTimeoutRef.current) clearTimeout(seekTimeoutRef.current);
          seekTimeoutRef.current = setTimeout(() => {
            isSeekingRef.current = false;
            renderFrame(video);
          }, 60);
        }
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(animId);
    };
  }, [renderFrame, updateCanvasDimensions]);

  // Calculate 3D Pop-up Scale & Corner Radius for the Video Window
  const entryProgress = Math.min(1, progress / 0.12);
  const exitProgress = Math.max(0, (progress - 0.9) / 0.1);

  const videoScale = 0.94 + entryProgress * 0.06 - exitProgress * 0.04;
  const videoRadius = Math.max(0, (1 - entryProgress) * 20 + exitProgress * 16);
  const videoShadowOpacity = (1 - entryProgress * 0.65) * 0.2;

  // Calculate slide style for clean floating kinetic transitions (Symmetrical Up & Down)
  const getBeatStyle = useCallback((index: number) => {
    const span = 1 / SCROLL_BEATS.length;
    const start = index * span;
    const end = (index + 1) * span;
    const mid = (start + end) / 2;

    const dist = Math.abs(progress - mid);
    const maxDist = span * 0.55;
    const rawOpacity = Math.max(0, Math.min(1, 1 - dist / maxDist));
    const opacity = Math.pow(rawOpacity, 1.35);
    const translateY = Math.max(-18, Math.min(18, (progress - mid) * 26));
    const scale = 0.97 + opacity * 0.03;

    return {
      opacity,
      transform: `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`,
      pointerEvents: opacity > 0.4 ? ('auto' as const) : ('none' as const),
      willChange: 'transform, opacity',
      visibility: opacity < 0.01 ? ('hidden' as const) : ('visible' as const),
    };
  }, [progress]);

  return (
    <section
      ref={containerRef}
      id="scroll-video-engine"
      className="relative w-full bg-white text-black"
      style={{ height: '320vh' }}
    >
      {/* Sticky Fullscreen Frame */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center bg-white z-10 p-2 sm:p-4 md:p-6">
        {/* 3D Pop-up Video Window Container */}
        <div
          className="relative w-full h-full overflow-hidden bg-zinc-950 will-change-transform flex items-center justify-center"
          style={{
            transform: `scale(${videoScale.toFixed(4)})`,
            borderRadius: `${videoRadius.toFixed(1)}px`,
            boxShadow: `0 20px 70px rgba(0, 0, 0, ${videoShadowOpacity.toFixed(3)})`,
          }}
        >
          {/* Direct hardware-accelerated video element (always active underneath, zero blank frames) */}
          <video
            ref={videoRef}
            src={VIDEO_SRC}
            muted
            playsInline
            preload="auto"
            poster="/gpttt_aligned_to_bg1.png"
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
          />

          {/* High-Performance Canvas Display Layer */}
          <canvas
            ref={canvasRef}
            className="relative z-10 w-full h-full object-cover object-center block filter contrast-[1.04] brightness-[1.01] pointer-events-none"
          />

          {/* Clean ambient vignette */}
          <div className="absolute inset-0 z-20 bg-gradient-to-t from-white/15 via-transparent to-white/20 pointer-events-none" />
        </div>

        {/* Minimal Floating Top Telemetry Bar (Carefully positioned below the fixed Header) */}
        <div className="absolute top-[calc(var(--header-height,4rem)+0.75rem)] sm:top-20 left-3 right-3 sm:left-10 sm:right-10 z-30 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-2 font-mono text-[0.65rem] sm:text-xs tracking-widest text-black bg-white/95 backdrop-blur-xl px-3 py-1.5 rounded-full border border-black/15 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-black animate-pulse" />
            <span className="font-bold">SYSTEM SCROLL</span>
            <span className="text-zinc-400">/</span>
            <span className="text-zinc-900 font-semibold">{(progress * 100).toFixed(0)}%</span>
          </div>

          <div className="hidden sm:flex items-center gap-2.5 font-mono text-xs text-zinc-700 bg-white/95 backdrop-blur-xl px-4 py-1.5 rounded-full border border-black/15 shadow-xs">
            <Cpu className="w-3.5 h-3.5 text-black" />
            <span>NOIR // AUTONOMOUS MATRIX</span>
          </div>
        </div>

        {/* Floating Minimal 3D Kinetic Text Overlays */}
        <div className="relative z-30 w-full max-w-3xl px-3 sm:px-6 md:px-8 flex flex-col items-center justify-center pointer-events-none">
          {SCROLL_BEATS.map((beat, idx) => {
            const style = getBeatStyle(idx);

            return (
              <div
                key={beat.id}
                className="absolute left-2 right-2 sm:left-auto sm:right-auto sm:w-[460px] md:w-[520px] mx-auto pointer-events-auto transition-none max-w-full"
                style={style}
              >
                <div className="relative bg-white/95 backdrop-blur-2xl border border-black/15 p-4 sm:p-7 md:p-8 rounded-sm shadow-[0_20px_50px_rgba(0,0,0,0.14)]">
                  {/* Four Corner Brackets */}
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

                  {/* System Tag */}
                  <div className="font-mono text-[0.62rem] sm:text-xs text-black font-bold uppercase tracking-widest mb-1.5 sm:mb-2 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-black rounded-full" />
                    <span>{beat.tag}</span>
                  </div>

                  {/* Headline */}
                  <h2 className="font-orbitron font-extrabold text-xs sm:text-base md:text-xl text-black uppercase tracking-wide leading-snug break-words">
                    {beat.headline}
                  </h2>

                  {/* Subtext */}
                  <p className="mt-1.5 sm:mt-2.5 font-jakarta text-zinc-700 text-[0.72rem] sm:text-xs md:text-sm leading-relaxed">
                    {beat.subtext}
                  </p>

                  {/* Metric Pill */}
                  {beat.metric && (
                    <div className="mt-2.5 sm:mt-4 pt-2.5 border-t border-black/10 flex items-center justify-between font-mono text-[0.62rem] sm:text-xs text-zinc-900">
                      <div className="flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5 text-black" />
                        <span className="font-bold text-black">{beat.metric}</span>
                      </div>
                      <span className="text-[0.58rem] sm:text-[0.65rem] text-zinc-500 uppercase tracking-widest">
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
        <div className="absolute bottom-3 sm:bottom-6 left-3 right-3 sm:left-10 sm:right-10 z-30 flex items-center justify-between pointer-events-none font-mono text-[0.65rem] sm:text-xs text-zinc-700">
          <div className="flex items-center gap-1.5 bg-white/95 backdrop-blur-xl px-3 py-1.5 rounded-full border border-black/15 shadow-xs">
            <Activity className="w-3.5 h-3.5 text-black" />
            <span>FRAME SYNC: 60FPS</span>
          </div>

          <div className="flex items-center gap-1.5 bg-white/95 backdrop-blur-xl px-3 py-1.5 rounded-full border border-black/15 shadow-xs">
            {SCROLL_BEATS.map((_, i) => (
              <div
                key={i}
                className={`transition-all duration-300 rounded-full ${
                  i === activeBeatIndex
                    ? 'w-3.5 sm:w-4 h-1.5 bg-black'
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
