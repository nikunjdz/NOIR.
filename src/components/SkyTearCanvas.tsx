import { useEffect, useRef, useState } from 'react';

export const ASSETS = {
  skyFull:
    'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_093712_934889a1-5507-486a-85e0-31c87bb725b2.png&w=2400&q=88',
  skyPlaceholder:
    'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_093712_934889a1-5507-486a-85e0-31c87bb725b2.png&w=640&q=70',
  painting:
    'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_093759_e422d95f-ccf0-42a4-ad64-da55c989689a.png&w=2400&q=88',
  hand:
    'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_094238_0cb8b41c-6868-49d6-b48c-0012d95b2932.png&w=900&q=90',
  statues:
    'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_094339_21b17037-cb1b-43e1-9e92-030a5e55fb67.png&w=1400&q=88',
  nightSky:
    'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_094037_b5fcf34f-3245-4e3e-9e1d-9d2a2d441bf9.png&w=2400&q=88',
  avatars:
    'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_094139_ba6408ec-3977-49ad-bba9-e0e20f5f557a.png&w=200&q=85',
} as const;

interface SkyTearCanvasProps {
  mode: 'hero' | 'night';
  onFirstMove?: () => void;
  className?: string;
}

const VERT_SRC = `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision highp float;

uniform vec2 uRes;
uniform float uTime;
uniform float uOpen;
uniform int uMode; // 0 = hero (painting + hand), 1 = night split
uniform vec2 uPointer; // aspect-corrected coords
uniform float uPointerActive;
uniform vec4 uTears[18]; // xy = pos (ac), z = radius, w = strength (0..1)

uniform sampler2D uSkyTex;
uniform sampler2D uUnderTex;
uniform sampler2D uHandTex;
uniform vec2 uSkySize;
uniform vec2 uUnderSize;
uniform float uHasTextures;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbmLow(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 m = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 3; i++) {
    v += a * (noise(p) * 2.0 - 1.0);
    p = m * p * 2.03 + vec2(17.1, 31.7);
    a *= 0.5;
  }
  return v;
}

float smax(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(a, b, h) + k * h * (1.0 - h);
}

// Cover-fit texture sampling in UV [0..1]^2
vec2 coverUV(vec2 screenUV, vec2 texSize, float zoom, vec2 offset) {
  float screenAspect = uRes.x / max(1.0, uRes.y);
  float texAspect = texSize.x / max(1.0, texSize.y);
  vec2 uv = screenUV - 0.5;
  if (screenAspect > texAspect) {
    uv.y *= texAspect / screenAspect;
  } else {
    uv.x *= screenAspect / texAspect;
  }
  uv /= zoom;
  uv += 0.5 + offset;
  return clamp(uv, 0.001, 0.999);
}

void main() {
  if (uHasTextures < 0.5) {
    gl_FragColor = vec4(0.45, 0.68, 0.92, 1.0);
    return;
  }

  vec2 uv01 = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / max(1.0, uRes.y);
  // Aspect-corrected coords: origin at centre, height = 1.0
  vec2 p = (uv01 - 0.5) * vec2(aspect, 1.0);

  // ── 1. Hole signed field (positive = paper torn away) ─────────────────
  float field = -1.0;
  vec2 holeCenter = vec2(0.0, -0.03);

  if (uMode == 0) {
    // Base hole centred at (0, -0.03), squeezed 14% horizontally
    vec2 q = p - holeCenter;
    q.x /= 0.86;
    float baseR = 0.235 * max(0.0001, uOpen);
    float irr = fbmLow(p * 3.8 + vec2(1.7, 4.2)) * 0.08 * clamp(uOpen, 0.0, 1.0);
    field = (baseR + irr) - length(q);
    if (uOpen <= 0.001) {
      field = -1.0;
    }
  } else {
    // Night band: vertical ragged tear at ~60% across (x_uv = 0.6 -> p.x = 0.1 * aspect),
    // slanted slightly and sweeping in from right on load
    float splitX = mix(aspect * 0.72, aspect * 0.10, clamp(uOpen, 0.0, 1.0));
    float slant = p.y * 0.11;
    float splitNoise = fbmLow(vec2(p.y * 2.8, 3.1)) * 0.17;
    field = p.x - (splitX + slant + splitNoise);
  }

  // Union with up to 18 cursor tears
  for (int i = 0; i < 18; i++) {
    vec4 t = uTears[i];
    if (t.z > 0.001 && t.w > 0.001) {
      float tearField = t.z * t.w - length(p - t.xy);
      field = smax(field, tearField, 0.045);
    }
  }

  // Live cursor tear (0.075 radius while pointer is over canvas)
  if (uPointerActive > 0.5) {
    float liveTear = 0.075 - length(p - uPointer);
    field = smax(field, liveTear, 0.045);
  }

  // Three octaves of ragged paper edge noise
  float edgeNoise =
      0.050 * (noise(p * 13.0 + vec2(2.3, 5.1)) * 2.0 - 1.0)
    + 0.022 * (noise(p * 42.0 + vec2(9.4, 1.8)) * 2.0 - 1.0)
    + 0.006 * (noise(p * 120.0 + vec2(4.1, 7.9)) * 2.0 - 1.0);
  field += edgeNoise;

  // ── 2. Sky & Underneath parallax UVs ───────────────────────────────────
  vec2 ptrNorm = uPointerActive > 0.5 ? clamp(uPointer / vec2(max(0.5, aspect), 1.0), -0.5, 0.5) : vec2(0.0);

  // Sky: zoomed 6%, sideways 2-min sine drift ±1.2%, slow noise flow 0.6%, pointer shift 0.6%
  float driftX = sin(uTime * 6.2831853 / 120.0) * 0.012;
  vec2 flow = vec2(
    noise(uv01 * 3.0 + vec2(uTime * 0.015, 0.0)) - 0.5,
    noise(uv01 * 3.0 + vec2(0.0, uTime * 0.015 + 5.2)) - 0.5
  ) * 0.006;
  vec2 skyUV = coverUV(uv01, uSkySize, 1.06, vec2(driftX, 0.0) + flow + ptrNorm * 0.006);
  // Flip Y because HTML image upload has Y top-down vs WebGL bottom-up
  vec3 skyCol = texture2D(uSkyTex, vec2(skyUV.x, 1.0 - skyUV.y)).rgb;

  // Underneath painting / night sky: zoomed 10%, opposite pointer shift up to 1.6%
  vec2 underUV = coverUV(uv01, uUnderSize, 1.10, -ptrNorm * 0.016);
  vec3 underCol = texture2D(uUnderTex, vec2(underUV.x, 1.0 - underUV.y)).rgb;

  // ── 3. Paper edge, lifted lip & inner hole shadow ──────────────────────
  float coreWidth = mix(0.007, 0.023, noise(p * 18.0 + vec2(11.3, 2.7)));
  float dOut = max(0.0, -field); // distance into intact paper

  // Lifted lip darkening up to 13% over soft 0.05 band + thin highlight before core
  float lipMask = 1.0 - smoothstep(coreWidth, coreWidth + 0.05, dOut);
  skyCol *= 1.0 - 0.13 * lipMask;
  float lipHighlight = smoothstep(coreWidth + 0.014, coreWidth + 0.003, dOut) * step(coreWidth * 0.95, dOut);
  skyCol += vec3(0.09) * lipHighlight;

  // White torn paper core (#fbfaf6) with fine fibre noise, darkening slightly right at hole
  float fibre = noise(p * 190.0) * 0.07 + noise(p * 65.0) * 0.04;
  vec3 paperCore = vec3(0.984, 0.980, 0.965) - vec3(fibre);
  paperCore *= mix(0.84, 1.0, smoothstep(0.0, 0.0045, dOut));

  float inCore = 1.0 - smoothstep(coreWidth - 0.002, coreWidth + 0.002, dOut);
  vec3 paperCol = mix(skyCol, paperCore, inCore);

  // Inside hole: darkened to 42% at rim, full brightness 0.075 units in
  float holeShade = mix(0.42, 1.0, smoothstep(0.0, 0.075, max(0.0, field)));
  vec3 insideCol = underCol * holeShade;

  float holeMask = smoothstep(-0.0018, 0.0018, field);
  vec3 col = mix(paperCol, insideCol, holeMask);

  // ── 4. Painted Hand on top (hero mode only) ────────────────────────────
  if (uMode == 0 && uOpen > 0.5) {
    float handVis = smoothstep(0.5, 0.85, uOpen);
    float handDrop = (1.0 - handVis) * 0.05;
    vec2 handCenter = holeCenter + vec2(0.045, -0.165 + handDrop);
    float handSize = 0.50;
    vec2 hUV = (p - handCenter) / handSize + 0.5;

    // Soft shadow cast onto paper outside the hole
    vec2 sUV = (p - (handCenter + vec2(-0.014, -0.018))) / handSize + 0.5;
    if (sUV.x > 0.0 && sUV.x < 1.0 && sUV.y > 0.0 && sUV.y < 1.0) {
      vec4 sSample = texture2D(uHandTex, vec2(sUV.x, 1.0 - sUV.y));
      // Wrist fade out top-right corner over inner half
      float wristFadeS = smoothstep(0.96, 0.45, sUV.x * 0.55 + sUV.y * 0.55);
      float sAlpha = sSample.a * wristFadeS * handVis;
      // Only cast shadow onto paper outside hole
      col *= 1.0 - 0.42 * sAlpha * (1.0 - holeMask);
    }

    if (hUV.x > 0.0 && hUV.x < 1.0 && hUV.y > 0.0 && hUV.y < 1.0) {
      vec4 hSample = texture2D(uHandTex, vec2(hUV.x, 1.0 - hUV.y));
      // Wrist corner (top-right: hUV.x -> 1, hUV.y -> 1) fades over inner half
      float wristFade = smoothstep(0.96, 0.45, hUV.x * 0.55 + hUV.y * 0.55);
      float hAlpha = hSample.a * wristFade * handVis;
      // Inside hole shaded to 62%, outside fully lit
      vec3 handLit = hSample.rgb * mix(1.0, 0.62, holeMask);
      col = mix(col, handLit, hAlpha);
    }
  }

  // ── 5. Animated film grain (±0.9%) ─────────────────────────────────────
  float grain = (hash(gl_FragCoord.xy + fract(uTime * 17.3) * 100.0) - 0.5) * 0.018;
  col += grain;

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

interface TearInstance {
  x: number;
  y: number;
  birth: number;
  duration: number;
  radius: number;
}

export function SkyTearCanvas({ mode, onFirstMove, className = '' }: SkyTearCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      powerPreference: 'high-performance',
    });

    if (!gl) {
      setFallback(true);
      return;
    }

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s);
        return null;
      }
      return s;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) {
      setFallback(true);
      return;
    }

    const prog = gl.createProgram();
    if (!prog) {
      setFallback(true);
      return;
    }
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      setFallback(true);
      return;
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );
    const aPos = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, 'uRes');
    const uTime = gl.getUniformLocation(prog, 'uTime');
    const uOpen = gl.getUniformLocation(prog, 'uOpen');
    const uMode = gl.getUniformLocation(prog, 'uMode');
    const uPointer = gl.getUniformLocation(prog, 'uPointer');
    const uPointerActive = gl.getUniformLocation(prog, 'uPointerActive');
    const uTears = gl.getUniformLocation(prog, 'uTears');
    const uSkyTex = gl.getUniformLocation(prog, 'uSkyTex');
    const uUnderTex = gl.getUniformLocation(prog, 'uUnderTex');
    const uHandTex = gl.getUniformLocation(prog, 'uHandTex');
    const uSkySize = gl.getUniformLocation(prog, 'uSkySize');
    const uUnderSize = gl.getUniformLocation(prog, 'uUnderSize');
    const uHasTextures = gl.getUniformLocation(prog, 'uHasTextures');

    const loadTex = (url: string, unit: number): Promise<{ tex: WebGLTexture; w: number; h: number }> =>
      new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          const tex = gl.createTexture();
          if (!tex) return reject(new Error('tex'));
          gl.activeTexture(gl.TEXTURE0 + unit);
          gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
          resolve({ tex, w: img.naturalWidth || 1600, h: img.naturalHeight || 900 });
        };
        img.onerror = reject;
        img.src = url;
      });

    let disposed = false;
    let texturesReady = false;
    let loadFinishTime = 0;
    let skySize = [2400, 1350];
    let underSize = [2400, 1350];
    const createdTextures: WebGLTexture[] = [];

    const underUrl = mode === 'hero' ? ASSETS.painting : ASSETS.nightSky;
    const promises = [
      loadTex(ASSETS.skyFull, 0),
      loadTex(underUrl, 1),
      ...(mode === 'hero' ? [loadTex(ASSETS.hand, 2)] : []),
    ];

    Promise.all(promises)
      .then((results) => {
        if (disposed) return;
        skySize = [results[0].w, results[0].h];
        underSize = [results[1].w, results[1].h];
        results.forEach((r) => createdTextures.push(r.tex));
        texturesReady = true;
        loadFinishTime = performance.now();
      })
      .catch(() => {
        if (!disposed) setFallback(true);
      });

    // Resize DPR up to 1.5
    let width = 1;
    let height = 1;
    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, Math.round(rect.width * dpr));
      height = Math.max(1, Math.round(rect.height * dpr));
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(container);

    // Visibility gating (only render while on screen)
    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(container);

    // Pointer & Tears
    const tears: TearInstance[] = [];
    const pointer = { x: 0, y: 0, active: false };
    let lastSpawn = { x: 999, y: 999 };
    let movedOnce = false;

    const toAspectCorrected = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      const aspect = rect.width / Math.max(1, rect.height);
      const nx = (clientX - rect.left) / Math.max(1, rect.width) - 0.5;
      const ny = 0.5 - (clientY - rect.top) / Math.max(1, rect.height);
      return { x: nx * aspect, y: ny };
    };

    const spawnTear = (x: number, y: number, radius: number, duration: number) => {
      if (prefersReduced) return;
      tears.push({
        x,
        y,
        birth: performance.now() * 0.001,
        duration,
        radius,
      });
      if (tears.length > 18) {
        tears.shift();
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const ac = toAspectCorrected(e.clientX, e.clientY);
      pointer.x = ac.x;
      pointer.y = ac.y;
      pointer.active = true;

      if (!movedOnce) {
        movedOnce = true;
        onFirstMove?.();
      }

      const dist = Math.hypot(ac.x - lastSpawn.x, ac.y - lastSpawn.y);
      if (dist >= 0.055) {
        lastSpawn = { x: ac.x, y: ac.y };
        const rad = 0.085 + Math.random() * 0.03;
        spawnTear(ac.x, ac.y, rad, mode === 'hero' ? 2.8 : 3.6);
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onPointerDown = (e: PointerEvent) => {
      // Ignore clicks on nav UI buttons
      if ((e.target as HTMLElement)?.closest('button, a')) return;
      const ac = toAspectCorrected(e.clientX, e.clientY);
      pointer.x = ac.x;
      pointer.y = ac.y;
      pointer.active = true;
      spawnTear(ac.x, ac.y, 0.17, 4.2);
    };

    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave);
    container.addEventListener('pointerdown', onPointerDown);

    const tearUniformData = new Float32Array(18 * 4);
    let rafId = 0;

    // Quartic ease-out with slight overshoot
    const easeOpening = (t: number) => {
      const c = 1 - Math.pow(1 - t, 4);
      const overshoot = Math.sin(t * Math.PI) * 0.055 * t;
      return c + overshoot;
    };

    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      if (!isVisible) return;

      const tSec = now * 0.001;
      let openVal = 0;

      if (texturesReady) {
        if (prefersReduced) {
          openVal = 1.0;
        } else {
          const sinceLoad = (now - loadFinishTime) * 0.001;
          const wait = mode === 'hero' ? 0.35 : 0.15;
          if (sinceLoad > wait) {
            const prog = Math.min(1, (sinceLoad - wait) / 1.5);
            openVal = easeOpening(prog);
          }
        }
      }

      // Build tears uniform array (18 slots)
      tearUniformData.fill(0);
      for (let i = tears.length - 1; i >= 0; i--) {
        const t = tears[i];
        const age = tSec - t.birth;
        if (age >= t.duration) {
          tears.splice(i, 1);
          continue;
        }
        const life = age / t.duration;
        const grow = Math.min(1, life / 0.07);
        // Smoothstep shrink
        const shrink =
          life < 0.07
            ? 1
            : 1 - (() => {
                const s = (life - 0.07) / 0.93;
                return s * s * (3 - 2 * s);
              })();
        const strength = grow * shrink;
        const idx = i * 4;
        tearUniformData[idx] = t.x;
        tearUniformData[idx + 1] = t.y;
        tearUniformData[idx + 2] = t.radius;
        tearUniformData[idx + 3] = strength;
      }

      gl.uniform2f(uRes, width, height);
      gl.uniform1f(uTime, prefersReduced ? 0 : tSec);
      gl.uniform1f(uOpen, openVal);
      gl.uniform1i(uMode, mode === 'hero' ? 0 : 1);
      gl.uniform2f(uPointer, pointer.x, pointer.y);
      gl.uniform1f(uPointerActive, pointer.active && !prefersReduced ? 1.0 : 0.0);
      gl.uniform4fv(uTears, tearUniformData);
      gl.uniform1i(uSkyTex, 0);
      gl.uniform1i(uUnderTex, 1);
      gl.uniform1i(uHandTex, 2);
      gl.uniform2f(uSkySize, skySize[0], skySize[1]);
      gl.uniform2f(uUnderSize, underSize[0], underSize[1]);
      gl.uniform1f(uHasTextures, texturesReady ? 1.0 : 0.0);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      container.removeEventListener('pointerdown', onPointerDown);
      createdTextures.forEach((tex) => gl.deleteTexture(tex));
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [mode, onFirstMove]);

  const hasPositionClass = /\b(absolute|fixed|sticky)\b/.test(className);

  return (
    <div
      ref={containerRef}
      className={`${hasPositionClass ? '' : 'relative'} overflow-hidden cursor-crosshair select-none touch-pan-y ${className}`}
      style={{
        backgroundImage: `url(${ASSETS.skyPlaceholder})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {!fallback ? (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block"
          aria-hidden="true"
        />
      ) : (
        <img
          src={ASSETS.skyFull}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          crossOrigin="anonymous"
        />
      )}
    </div>
  );
}
