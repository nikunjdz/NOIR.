import { useEffect, useRef, useState, useCallback } from 'react';
import { SCROLL_BEATS, VIDEO_SRC } from '../data';
import { CornerTopLeft, CornerTopRight, CornerBottomLeft, CornerBottomRight } from './Svgs';
import { Zap, Activity, Cpu } from 'lucide-react';

// ─── Device detection ─────────────────────────────────────────────────────────
const IS_MOBILE =
  typeof window !== 'undefined' &&
  (/iPhone|iPad|iPod|Android|Mobile/i.test(navigator.userAgent) || window.innerWidth < 768);

// More frames = smoother scrub on mobile; desktop uses live seek
const TOTAL_FRAMES = IS_MOBILE ? 90 : 60;

// ─── Smooth easing helpers ────────────────────────────────────────────────────
function easeInOut(t: number): number {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}

// Exponential ease-out — snappier entry, silky deceleration
function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

export function ScrollVideoSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [progress, setProgress] = useState(0);
  const [activeBeatIndex, setActiveBeatIndex] = useState(0);
  const [cacheReady, setCacheReady] = useState(false);

  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  // For spring-damped desktop interpolation
  const velocityRef = useRef(0);
  const lastRafTimeRef = useRef(0);

  // Pre-decoded frame cache: ImageBitmaps for instant GPU blitting on mobile
  const framesCacheRef = useRef<(ImageBitmap | null)[]>([]);
  const framesReadyCountRef = useRef(0);
  // Track last rendered frame index — avoids redundant canvas blits
  const lastFrameIdxRef = useRef(-1);

  // Draw image or video with crisp object-cover centering and mobile portrait focal alignment
  const renderFrame = useCallback((source: CanvasImageSource) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    if (canvasWidth === 0 || canvasHeight === 0) return;

    const sourceWidth =
      (source as HTMLVideoElement).videoWidth ||
      (source as HTMLImageElement).width ||
      (source as ImageBitmap).width ||
      0;
    const sourceHeight =
      (source as HTMLVideoElement).videoHeight ||
      (source as HTMLImageElement).height ||
      (source as ImageBitmap).height ||
      0;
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

  // ─── Pre-decode all video frames into GPU-ready ImageBitmaps ─────────────
  // KEY FIX: on mobile we never seek the live <video> during scroll.
  // We blit pre-decoded ImageBitmaps which is ~10x faster on iOS/Android.
  useEffect(() => {
    let isMounted = true;
    const offscreenVideo = document.createElement('video');
    offscreenVideo.src = VIDEO_SRC;
    offscreenVideo.muted = true;
    offscreenVideo.playsInline = true;
    (offscreenVideo as any).webkitPlaysInline = true;
    offscreenVideo.preload = 'auto';
    offscreenVideo.crossOrigin = 'anonymous';

    const cache: (ImageBitmap | null)[] = new Array(TOTAL_FRAMES).fill(null);
    framesCacheRef.current = cache;
    framesReadyCountRef.current = 0;

    const captureFrames = async () => {
      if (!isMounted) return;
      const duration = offscreenVideo.duration;
      if (!duration || isNaN(duration)) return;

      for (let i = 0; i < TOTAL_FRAMES; i++) {
        if (!isMounted) break;

        const targetTime = (i / (TOTAL_FRAMES - 1)) * (duration - 0.05);

        await new Promise<void>((resolve) => {
          // Mobile needs longer timeout per seek — iOS can be slow
          const timeout = setTimeout(resolve, IS_MOBILE ? 300 : 120);
          const onSeeked = () => {
            clearTimeout(timeout);
            offscreenVideo.removeEventListener('seeked', onSeeked);
            resolve();
          };
          offscreenVideo.addEventListener('seeked', onSeeked, { once: true });
          offscreenVideo.currentTime = targetTime;
        });

        if (!offscreenVideo.videoWidth) continue;

        try {
          let bitmap: ImageBitmap;
          if ('createImageBitmap' in window) {
            bitmap = await createImageBitmap(offscreenVideo);
          } else {
            // Fallback for old iOS Safari that doesn't support createImageBitmap on video
            const tmp = document.createElement('canvas');
            tmp.width = offscreenVideo.videoWidth;
            tmp.height = offscreenVideo.videoHeight;
            const ctx = tmp.getContext('2d');
            if (!ctx) continue;
            ctx.drawImage(offscreenVideo, 0, 0);
            bitmap = await createImageBitmap(tmp);
          }

          cache[i] = bitmap;
          framesReadyCountRef.current = i + 1;

          // Show first frame immediately on canvas
          if (i === 0 && isMounted) {
            updateCanvasDimensions();
            renderFrame(bitmap);
          }

          // Signal ready once 6 frames decoded — RAF loop can start using cache
          if (i === 5 && isMounted) {
            setCacheReady(true);
          }
        } catch {
          // silently continue on decode failure
        }
      }

      if (isMounted) setCacheReady(true);
    };

    const handleLoaded = () => captureFrames().catch(() => {});

    offscreenVideo.addEventListener('loadeddata', handleLoaded, { once: true });
    // Some mobile browsers only fire canplay, not loadeddata
    offscreenVideo.addEventListener('canplay', handleLoaded, { once: true });

    return () => {
      isMounted = false;
      offscreenVideo.removeEventListener('loadeddata', handleLoaded);
      offscreenVideo.removeEventListener('canplay', handleLoaded);
      offscreenVideo.src = '';
      // Release GPU memory for all cached bitmaps
      (framesCacheRef.current as (ImageBitmap | null)[]).forEach((bmp) => bmp?.close?.());
      framesCacheRef.current = [];
    };
  }, [renderFrame, updateCanvasDimensions]);

  // ─── Initialize the visible video element (desktop live-seek fallback) ─────
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.playsInline = true;
    (video as any).webkitPlaysInline = true;
    video.preload = 'auto';

    const primeVideo = async () => {
      try {
        await video.play();
        video.pause();
      } catch {
        // Browser policy block — fine, canvas is our display layer
      }
      updateCanvasDimensions();
      // Only render video directly on desktop; mobile uses bitmap cache
      if (!IS_MOBILE) renderFrame(video);
    };

    const handleLoaded = () => primeVideo();
    const handleSeeked = () => { if (!IS_MOBILE) renderFrame(video); };

    video.addEventListener('loadedmetadata', handleLoaded);
    video.addEventListener('loadeddata', handleLoaded);
    video.addEventListener('canplay', handleLoaded);
    video.addEventListener('seeked', handleSeeked);

    if (video.readyState >= 2) primeVideo();

    // requestVideoFrameCallback: near-zero-latency desktop canvas sync
    let rvfcId: number;
    if (!IS_MOBILE && 'requestVideoFrameCallback' in video) {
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
      if (rvfcId && 'cancelVideoFrameCallback' in video) {
        (video as any).cancelVideoFrameCallback(rvfcId);
      }
    };
  }, [renderFrame, updateCanvasDimensions]);

  // ─── Main RAF loop — smooth scroll tracking + frame rendering ─────────────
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

    const onResize = () => { onScroll(); updateCanvasDimensions(); };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    // iOS fires scroll via touchmove — catch it explicitly for section-pinned sticky layout
    window.addEventListener('touchmove', onScroll, { passive: true });

    onScroll();
    updateCanvasDimensions();

    let lastSeekTime = 0;
    let lastStateUpdate = 0;

    const loop = (now: number) => {
      // dt in units of one 60fps frame — clamp to avoid huge jump after tab switch
      const dt = Math.min((now - (lastRafTimeRef.current || now)) / 16.667, 3.0);
      lastRafTimeRef.current = now;

      const target = targetProgressRef.current;
      const current = currentProgressRef.current;
      const diff = target - current;

      if (IS_MOBILE) {
        // Frame-rate-independent lerp tuned for 60fps mobile screens.
        // Math.pow(0.06, dt) → ~94% of diff closes per frame at 60fps
        // — aggressive enough to feel instant, not laggy.
        const factor = 1 - Math.pow(0.06, dt);
        currentProgressRef.current += diff * factor;
        currentProgressRef.current = Math.max(0, Math.min(1, currentProgressRef.current));
      } else {
        // Critically-damped spring: snappy response, no overshoot
        // stiffness=9 makes it more responsive than old 7; damping=0.65 keeps it tight
        const stiffness = 9.0;
        const damping = 0.65;
        velocityRef.current += diff * stiffness * dt * 0.01;
        velocityRef.current *= Math.pow(damping, dt);
        currentProgressRef.current += velocityRef.current * dt * 0.01;
        // Hard-clamp — prevent overshoot beyond scroll bounds
        currentProgressRef.current = Math.max(0, Math.min(1, currentProgressRef.current));
      }

      const p = Math.max(0, Math.min(1, currentProgressRef.current));

      // ── Throttle React state to ~24fps — keeps RAF free from render overhead ──
      if (now - lastStateUpdate > 42) {
        lastStateUpdate = now;
        setProgress(p);
        const beatIdx = Math.min(
          SCROLL_BEATS.length - 1,
          Math.max(0, Math.floor(p * SCROLL_BEATS.length))
        );
        setActiveBeatIndex(beatIdx);
      }

      if (IS_MOBILE) {
        // ── Mobile: blit pre-decoded bitmap (zero seek lag) ──
        const cache = framesCacheRef.current;
        const readyCount = framesReadyCountRef.current;
        if (readyCount > 0) {
          const frameIdx = Math.max(
            0,
            Math.min(readyCount - 1, Math.floor(p * (readyCount - 1) + 0.5))
          );
          // Skip redundant blits — only draw when frame actually changes
          if (frameIdx !== lastFrameIdxRef.current) {
            lastFrameIdxRef.current = frameIdx;
            const bitmap = cache[frameIdx];
            if (bitmap) renderFrame(bitmap);
          }
        }
      } else {
        // ── Desktop: seek live video — minimise threshold for frame-accurate scrub ──
        const video = videoRef.current;
        if (video && video.duration && !isNaN(video.duration)) {
          const targetTime = Math.max(0.01, Math.min(video.duration - 0.05, p * video.duration));
          // 0.005s threshold = ~⅓ frame at 60fps — effectively frame-perfect scrubbing
          // 6ms min-interval prevents hammering the decoder while still being responsive
          if (Math.abs(video.currentTime - targetTime) > 0.005 && now - lastSeekTime > 6) {
            lastSeekTime = now;
            try {
              if ('fastSeek' in video && typeof (video as any).fastSeek === 'function') {
                (video as any).fastSeek(targetTime);
              } else {
                video.currentTime = targetTime;
              }
            } catch { /* ignore seek errors */ }
          }
        }
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('touchmove', onScroll);
      cancelAnimationFrame(animId);
    };
  }, [renderFrame, updateCanvasDimensions]);

  // ─── Video window 3D transform — eased symmetrically ────────────────────────
  const entryT = easeOutExpo(Math.min(1, progress / 0.10));
  const exitT  = easeInOut(Math.max(0, (progress - 0.90) / 0.10));

  const videoScale = 0.92 + entryT * 0.08 - exitT * 0.04;
  const videoRadius = Math.max(0, (1 - entryT) * 24 + exitT * 16);
  const videoShadowOpacity = (1 - entryT * 0.65) * 0.2;

  // ─── Beat overlay animation — symmetric translate for scroll up & down ────────
  const getBeatStyle = useCallback((index: number) => {
    const span = 1 / SCROLL_BEATS.length;
    const start = index * span;
    const end = (index + 1) * span;
    const mid = (start + end) / 2;

    const dist = Math.abs(progress - mid);
    const maxDist = span * 0.55;
    const rawOpacity = Math.max(0, Math.min(1, 1 - dist / maxDist));
    // Steeper power = crisper fade transitions
    const opacity = Math.pow(rawOpacity, 1.2);
    // Symmetric: proportional to distance from beat centre — same feel up & down
    const translateY = Math.max(-18, Math.min(18, (progress - mid) / span * 18));
    const scale = 0.97 + opacity * 0.03;

    return {
      opacity,
      transform: `translate3d(0, ${translateY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`,
      pointerEvents: opacity > 0.35 ? ('auto' as const) : ('none' as const),
      willChange: 'transform, opacity',
      visibility: opacity < 0.01 ? ('hidden' as const) : ('visible' as const),
      transition: 'none',
    };
  }, [progress]);

  return (
    <section
      ref={containerRef}
      id="scroll-video-engine"
      className="relative w-full bg-white text-black"
      style={{ height: '320vh' }}
    >
      {/* Sticky Fullscreen Frame — 100dvh avoids iOS browser chrome clipping */}
      <div className="sticky top-0 left-0 w-full overflow-hidden flex items-center justify-center bg-white z-10 p-2 sm:p-4 md:p-6" style={{ height: '100dvh' }}>
        {/* 3D Pop-up Video Window */}
        <div
          className="relative w-full h-full overflow-hidden bg-zinc-950 flex items-center justify-center"
          style={{
            transform: `scale(${videoScale.toFixed(5)})`,
            borderRadius: `${videoRadius.toFixed(2)}px`,
            boxShadow: `0 20px 70px rgba(0,0,0,${videoShadowOpacity.toFixed(3)})`,
            willChange: 'transform, border-radius',
          }}
        >
          {/* Poster + shimmer shown while bitmap cache builds — no blank flash */}
          {!cacheReady && (
            <>
              <img
                src="/gpttt_aligned_to_bg1.png"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover object-[46%_center] sm:object-center"
                style={{ transition: 'opacity 0.4s ease' }}
              />
              {/* Loading shimmer overlay */}
              <div
                className="absolute inset-0 z-10 pointer-events-none"
                style={{
                  background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.06) 50%, transparent 100%)',
                  backgroundSize: '200% 100%',
                  animation: 'shimmer 1.6s infinite',
                }}
              />
            </>
          )}

          {/* Video element — visible on desktop, hidden on mobile (canvas does the work) */}
          <video
            ref={videoRef}
            src={VIDEO_SRC}
            muted
            playsInline
            // @ts-ignore
            webkit-playsinline="true"
            x-webkit-airplay="deny"
            preload="auto"
            poster="/gpttt_aligned_to_bg1.png"
            className="absolute inset-0 w-full h-full object-cover object-[46%_center] sm:object-center pointer-events-none"
            style={{ opacity: IS_MOBILE ? 0 : 1 }}
          />

          {/* Canvas — the actual display layer on both mobile and desktop */}
          <canvas
            ref={canvasRef}
            className="relative z-10 w-full h-full block pointer-events-none"
            style={{ objectFit: 'cover', filter: 'contrast(1.04) brightness(1.01)' }}
          />

          {/* Ambient vignette */}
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
            <span>FRAME SYNC: {IS_MOBILE ? 'BITMAP' : '60FPS'}</span>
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

