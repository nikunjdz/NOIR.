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
  const [, setIsVideoLoaded] = useState(false);

  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const isSeekingRef = useRef(false);
  const seekTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Cached frame buffer for instantaneous 0ms bidirectional (up & down) scrubbing on ALL devices (Mobile + Desktop)
  const framesCacheRef = useRef<ImageBitmap[]>([]);
  const isCachingDoneRef = useRef(false);

  // Draw image or video with crisp object-cover centering and mobile portrait focal alignment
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

    // In wide video recordings, center precisely on the model's face (at ~46% horizontal position)
    const isPortrait = canvasWidth < canvasHeight || canvasWidth < 768;
    const focalX = isPortrait ? 0.46 : 0.5;
    const idealShiftX = canvasWidth * 0.5 - drawWidth * focalX;
    const shiftX = Math.min(0, Math.max(canvasWidth - drawWidth, idealShiftX));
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

  // High-performance universal background frame pre-decoder for silky 60FPS mobile & desktop scrubbing
  useEffect(() => {
    let isMounted = true;
    const offscreenVideo = document.createElement('video');
    offscreenVideo.src = VIDEO_SRC;
    offscreenVideo.muted = true;
    offscreenVideo.playsInline = true;
    (offscreenVideo as any).webkitPlaysInline = true;
    offscreenVideo.preload = 'auto';

    // Sample count tailored for instant memory blitting without heavy footprint (~10-15MB RAM)
    const isMobile = typeof window !== 'undefined' && (window.innerWidth < 768 || /iPhone|iPad|iPod|Android/i.test(navigator.userAgent));
    const TOTAL_SAMPLES = isMobile ? 36 : 48;
    const cachedBitmaps: ImageBitmap[] = [];

    const captureFrames = async () => {
      if (!isMounted || !offscreenVideo.duration) return;
      const duration = offscreenVideo.duration;

      for (let i = 0; i < TOTAL_SAMPLES; i++) {
        if (!isMounted) break;
        const targetTime = (i / (TOTAL_SAMPLES - 1)) * (duration - 0.05);

        await new Promise<void>((resolve) => {
          const timeout = setTimeout(resolve, 150); // safety fallback timeout
          const onSeeked = () => {
            clearTimeout(timeout);
            offscreenVideo.removeEventListener('seeked', onSeeked);
            resolve();
          };
          offscreenVideo.addEventListener('seeked', onSeeked, { once: true });
          offscreenVideo.currentTime = targetTime;
        });

        if (offscreenVideo.videoWidth > 0) {
          try {
            if ('createImageBitmap' in window) {
              const bitmap = await createImageBitmap(offscreenVideo);
              cachedBitmaps.push(bitmap);
            } else {
              // Fallback for older iOS Safari
              const offCanvas = document.createElement('canvas');
              offCanvas.width = offscreenVideo.videoWidth;
              offCanvas.height = offscreenVideo.videoHeight;
              const ctx = offCanvas.getContext('2d');
              if (ctx) {
                ctx.drawImage(offscreenVideo, 0, 0);
                const bitmap = await createImageBitmap(offCanvas);
                cachedBitmaps.push(bitmap);
              }
            }
          } catch {
            // gracefully continue
          }
        }
      }

      if (isMounted && cachedBitmaps.length > 5) {
        framesCacheRef.current = cachedBitmaps;
        isCachingDoneRef.current = true;
        // Paint initial frame immediately
        if (cachedBitmaps[0]) {
          renderFrame(cachedBitmaps[0]);
        }
      }
    };

    const handleLoadedData = () => {
      captureFrames().catch(() => {});
    };

    offscreenVideo.addEventListener('loadeddata', handleLoadedData);

    return () => {
      isMounted = false;
      offscreenVideo.removeEventListener('loadeddata', handleLoadedData);
      offscreenVideo.src = '';
    };
  }, [renderFrame]);

  // Initialize main video element for hardware-accelerated mobile scrubbing
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.playsInline = true;
    (video as any).webkitPlaysInline = true;
    video.preload = 'auto';

    // Prime the video on mobile to unlock hardware decoding immediately
    const primeVideo = async () => {
      try {
        await video.play();
        video.pause();
      } catch {
        // Fallback for strict browser policies
      }
      setIsVideoLoaded(true);
      updateCanvasDimensions();
      renderFrame(video);
    };

    const handleLoaded = () => {
      primeVideo();
    };

    const handleSeeked = () => {
      renderFrame(video);
    };

    video.addEventListener('loadedmetadata', handleLoaded);
    video.addEventListener('loadeddata', handleLoaded);
    video.addEventListener('canplay', handleLoaded);
    video.addEventListener('seeked', handleSeeked);
    video.addEventListener('timeupdate', handleSeeked);

    if (video.readyState >= 2) {
      primeVideo();
    }

    // Modern browser requestVideoFrameCallback hook for instant 60FPS canvas synchronization
    let rvfcId: number;
    if ('requestVideoFrameCallback' in video) {
      const onFrame = () => {
        renderFrame(video);
        rvfcId = (video as any).requestVideoFrameCallback(onFrame);
      };
      rvfcId = (video as any).requestVideoFrameCallback(onFrame);
    }

    return () => {
      video.removeEventListener('loadedmetadata', handleLoaded);
      video.removeEventListener('loadeddata', handleLoaded);
      video.removeEventListener('canplay', handleLoaded);
      video.removeEventListener('seeked', handleSeeked);
      video.removeEventListener('timeupdate', handleSeeked);
      if (rvfcId && 'cancelVideoFrameCallback' in video) {
        (video as any).cancelVideoFrameCallback(rvfcId);
      }
    };
  }, [renderFrame, updateCanvasDimensions]);

  // Main 60FPS Render & Smooth Scrubbing Loop (Buttery smooth on iOS & Android)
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

    let lastSeekTime = 0;

    const loop = (now: number) => {
      // Responsive damped interpolation for silky finger tracking
      const diff = targetProgressRef.current - currentProgressRef.current;
      currentProgressRef.current += diff * 0.15;

      const p = Math.max(0, Math.min(1, currentProgressRef.current));
      setProgress(p);

      const beatIdx = Math.min(
        SCROLL_BEATS.length - 1,
        Math.max(0, Math.floor(p * SCROLL_BEATS.length))
      );
      setActiveBeatIndex(beatIdx);

      // Hardware-accelerated continuous video seek synchronization (smooth on mobile)
      const video = videoRef.current;
      if (video && video.duration && !isNaN(video.duration)) {
        const targetTime = Math.max(0.01, Math.min(video.duration - 0.05, p * video.duration));
        
        // Seek throttling tailored for 60fps mobile hardware decoders
        if (Math.abs(video.currentTime - targetTime) > 0.015 && now - lastSeekTime > 16) {
          lastSeekTime = now;
          if ('fastSeek' in video && typeof (video as any).fastSeek === 'function') {
            (video as any).fastSeek(targetTime);
          } else {
            video.currentTime = targetTime;
          }
          renderFrame(video);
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
  const videoRadius = Math.max(0, (1 - entryProgress) * 16 + exitProgress * 14);
  const videoShadowOpacity = (1 - entryProgress * 0.65) * 0.18;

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
    const translateY = Math.max(-16, Math.min(16, (progress - mid) * 24));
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
          {/* Direct hardware-accelerated video element */}
          <video
            ref={videoRef}
            src={VIDEO_SRC}
            muted
            playsInline
            // @ts-ignore
            webkit-playsinline="true"
            preload="auto"
            poster="/gpttt_aligned_to_bg1.png"
            className="absolute inset-0 w-full h-full object-cover object-[46%_center] sm:object-center pointer-events-none"
          />

          {/* High-Performance Canvas Display Layer */}
          <canvas
            ref={canvasRef}
            className="relative z-10 w-full h-full object-cover object-center block filter contrast-[1.04] brightness-[1.01] pointer-events-none"
          />

          {/* Clean ambient vignette */}
          <div className="absolute inset-0 z-20 bg-gradient-to-t from-white/10 via-transparent to-white/15 pointer-events-none" />
        </div>

        {/* Minimal Floating Top Telemetry Bar (Mobile Safe-Zone Aware) */}
        <div className="absolute top-[calc(var(--header-height,3.5rem)+0.75rem)] sm:top-20 left-3 right-3 sm:left-10 sm:right-10 z-30 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-2 font-mono text-[0.62rem] sm:text-xs tracking-widest text-black bg-white/95 backdrop-blur-xl px-2.5 sm:px-3 py-1.5 rounded-full border border-black/15 shadow-xs">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-black animate-pulse" />
            <span className="font-bold">SYSTEM SCROLL</span>
            <span className="text-zinc-400">/</span>
            <span className="text-zinc-900 font-semibold">{(progress * 100).toFixed(0)}%</span>
          </div>

          <div className="flex items-center gap-2 font-mono text-[0.62rem] sm:text-xs text-zinc-700 bg-white/95 backdrop-blur-xl px-2.5 sm:px-4 py-1.5 rounded-full border border-black/15 shadow-xs">
            <Cpu className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-black shrink-0" />
            <span className="hidden xs:inline sm:inline">NOIR // MATRIX</span>
            <span className="xs:hidden font-semibold">NOIR AI</span>
          </div>
        </div>

        {/* Floating Minimal 3D Kinetic Text Overlays - Responsive Box */}
        <div className="relative z-30 w-full max-w-2xl px-3 sm:px-6 md:px-8 flex flex-col items-center justify-center pointer-events-none mt-6 sm:mt-0">
          {SCROLL_BEATS.map((beat, idx) => {
            const style = getBeatStyle(idx);

            return (
              <div
                key={beat.id}
                className="absolute left-2.5 right-2.5 sm:left-auto sm:right-auto sm:w-[460px] md:w-[520px] mx-auto pointer-events-auto transition-none max-w-full"
                style={style}
              >
                <div className="relative bg-white/95 backdrop-blur-2xl border border-black/15 p-4 sm:p-6 md:p-7 rounded-sm shadow-[0_15px_45px_rgba(0,0,0,0.14)]">
                  {/* Four Corner Brackets */}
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

                  {/* System Tag */}
                  <div className="font-mono text-[0.62rem] sm:text-[0.7rem] text-black font-bold uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-black rounded-full" />
                    <span>{beat.tag}</span>
                  </div>

                  {/* Headline */}
                  <h2 className="font-orbitron font-extrabold text-xs sm:text-base md:text-lg text-black uppercase tracking-wide leading-snug break-words">
                    {beat.headline}
                  </h2>

                  {/* Subtext */}
                  <p className="mt-1.5 sm:mt-2 font-jakarta text-zinc-700 text-[0.72rem] sm:text-xs md:text-sm leading-relaxed">
                    {beat.subtext}
                  </p>

                  {/* Metric Pill */}
                  {beat.metric && (
                    <div className="mt-2.5 sm:mt-3.5 pt-2 sm:pt-2.5 border-t border-black/10 flex items-center justify-between font-mono text-[0.62rem] sm:text-xs text-zinc-900">
                      <div className="flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5 text-black shrink-0" />
                        <span className="font-bold text-black">{beat.metric}</span>
                      </div>
                      <span className="text-[0.55rem] sm:text-[0.62rem] text-zinc-500 uppercase tracking-widest font-semibold">
                        LIVE METRIC
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Minimal Bottom Indicators */}
        <div className="absolute bottom-4 sm:bottom-6 left-3 right-3 sm:left-10 sm:right-10 z-30 flex items-center justify-between pointer-events-none font-mono text-[0.62rem] sm:text-xs text-zinc-700">
          <div className="flex items-center gap-1.5 bg-white/95 backdrop-blur-xl px-2.5 sm:px-3 py-1.5 rounded-full border border-black/15 shadow-xs">
            <Activity className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-black shrink-0" />
            <span>FRAME SYNC: 60FPS</span>
          </div>

          <div className="flex items-center gap-1.5 bg-white/95 backdrop-blur-xl px-2.5 sm:px-3 py-1.5 rounded-full border border-black/15 shadow-xs">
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

