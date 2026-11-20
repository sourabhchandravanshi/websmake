import React, { useRef, useState, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useVelocity,
  useSpring,
  useTransform,
  useMotionValue,
  useAnimationFrame,
} from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import Header from './Header';

// ============================================================================
// STIPPLE ORB - MATH & CANVAS ENGINE
// ============================================================================

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function fibSphere(n, seed) {
  const rnd = mulberry32(seed);
  const out = new Float32Array(n * 5);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - ((i + 0.5) / n) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = golden * i + (rnd() - 0.5) * 0.35;
    out[i * 5] = Math.cos(th) * r;
    out[i * 5 + 1] = y;
    out[i * 5 + 2] = Math.sin(th) * r;
    const j = rnd();
    out[i * 5 + 3] = 1 + j * j * j * 0.16 - 0.015;
    out[i * 5 + 4] = rnd();
  }
  return out;
}

function rotate(x, y, z, cy, sy, cx, sx, out) {
  const x1 = x * cy + z * sy;
  const z1 = -x * sy + z * cy;
  out[0] = x1;
  out[1] = y * cx - z1 * sx;
  out[2] = y * sx + z1 * cx;
  return out;
}

const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

const LIGHT = (() => {
  const v = [0.5, -0.72, 0.48];
  const l = Math.hypot(v[0], v[1], v[2]);
  return [v[0] / l, v[1] / l, v[2] / l];
})();

function shade(x, y, z) {
  const lit = x * LIGHT[0] + y * LIGHT[1] + z * LIGHT[2];
  return { lit, density: 0.1 + 0.9 * smooth(-0.7, 0.75, lit) };
}

function hexToRgb(hex) {
  let h = hex.trim().replace(/^#/, '');
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  const n = parseInt(h.slice(0, 6), 16);
  if (!Number.isFinite(n) || h.length < 6) return [16, 185, 129];
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function ramp(a, b, steps) {
  const out = [];
  for (let i = 0; i < steps; i++) {
    const t = steps === 1 ? 1 : i / (steps - 1);
    out.push(
      'rgb(' +
        Math.round(a[0] + (b[0] - a[0]) * t) +
        ',' +
        Math.round(a[1] + (b[1] - a[1]) * t) +
        ',' +
        Math.round(a[2] + (b[2] - a[2]) * t) +
        ')'
    );
  }
  return out;
}

function makeBuckets(colors, alphas) {
  const b = [];
  for (let i = 0; i < colors * alphas; i++) b.push([]);
  return {
    colors,
    alphas,
    add(c, a, x, y, s) {
      b[c * alphas + a].push(x, y, s);
    },
    flush(ctx, palette) {
      for (let c = 0; c < colors; c++) {
        for (let a = 0; a < alphas; a++) {
          const list = b[c * alphas + a];
          if (!list.length) continue;
          ctx.fillStyle = palette[c];
          ctx.globalAlpha = (a + 1) / alphas;
          for (let i = 0; i < list.length; i += 3) {
            const s = list[i + 2];
            ctx.fillRect(list[i] - s / 2, list[i + 1] - s / 2, s, s);
          }
          list.length = 0;
        }
      }
      ctx.globalAlpha = 1;
    },
  };
}

function sizeCanvas(wrap, canvas) {
  const r = wrap.getBoundingClientRect();
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = Math.max(1, Math.round(r.width));
  const h = Math.max(1, Math.round(r.height));
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  canvas.style.width = w + 'px';
  canvas.style.height = h + 'px';
  return { w, h, dpr };
}

function useOnScreen(ref, margin = '0px') {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setOn(true);
      return;
    }
    const io = new IntersectionObserver(
      (es) => setOn(es[es.length - 1].isIntersecting),
      { rootMargin: margin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin]);
  return on;
}

function StippleOrb({ accent = '#10b981', label = 'Interactive AI Stipple Orb' }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const [touched, setTouched] = useState(false);
  const on = useOnScreen(wrapRef, '120px');
  const api = useRef({ nudge: () => {}, ripple: () => {} });

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const grey = [118, 118, 112];
    const warm = hexToRgb(accent);
    const hot = [
      Math.min(255, warm[0] + 40),
      Math.min(255, warm[1] + 50),
      Math.min(255, warm[2] + 40),
    ];
    const colors = ramp(grey, warm, 14).concat(ramp(warm, hot, 3).slice(1));
    const buckets = makeBuckets(colors.length, 5);

    let W = 0;
    let H = 0;
    let dpr = 1;
    let pts = fibSphere(10, 7);
    let n = 0;

    const resize = () => {
      const s = sizeCanvas(wrap, canvas);
      W = s.w;
      H = s.h;
      dpr = s.dpr;
      const want = Math.round(Math.min(15000, Math.max(5000, (W * H) / 24)));
      if (want !== n) {
        n = want;
        pts = fibSphere(n, 11);
      }
    };
    resize();

    const st = {
      yaw: 0.9,
      pitch: -0.32,
      vel: 0.12,
      auto: 0.12,
      drag: false,
      moved: 0,
      lx: 0,
      ly: 0,
      lt: 0,
      px: -1e4,
      py: -1e4,
      hover: 0,
      hoverTo: 0,
      ripples: [],
    };
    const tmp = [0, 0, 0];
    let last = performance.now();
    let raf = 0;
    let running = false;

    const draw = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!st.drag) {
        st.vel += (st.auto - st.vel) * Math.min(1, dt * 1.6);
        st.yaw += st.vel * dt;
      }
      st.hover += (st.hoverTo - st.hover) * Math.min(1, dt * 6);
      st.ripples = st.ripples.filter((r) => now - r.t < 1600);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const R = Math.min(W, H) * 0.43;
      const cx = W / 2;
      const cy = H / 2;
      const cyw = Math.cos(st.yaw);
      const syw = Math.sin(st.yaw);
      const cp = Math.cos(st.pitch);
      const sp = Math.sin(st.pitch);
      const rad = Math.max(70, R * 0.38);
      const rad2 = rad * rad;
      const base = Math.max(1.05, R / 210);

      const gx = cx + LIGHT[0] * R * 0.55;
      const gy = cy + LIGHT[1] * R * 0.55;
      const glow = ctx.createRadialGradient(gx, gy, 0, gx, gy, R * 1.05);
      glow.addColorStop(0, `rgba(${warm[0]},${warm[1]},${warm[2]},0.18)`);
      glow.addColorStop(1, `rgba(${warm[0]},${warm[1]},${warm[2]},0)`);
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.02, 0, Math.PI * 2);
      ctx.fill();

      for (let i = 0; i < n; i++) {
        const o = i * 5;
        rotate(pts[o], pts[o + 1], pts[o + 2], cyw, syw, cp, sp, tmp);
        const x = tmp[0];
        const y = tmp[1];
        const z = tmp[2];
        const k = pts[o + 3];
        let sx = cx + x * R * k;
        let sy = cy + y * R * k;
        const sh = shade(x, y, z);
        let lit = sh.lit;
        let alpha = (sh.density - pts[o + 4]) * 5;
        if (alpha <= 0.02) continue;
        if (alpha > 1) alpha = 1;
        if (z < 0) alpha *= 0.08 + 0.22 * (1 + z);

        for (let r = 0; r < st.ripples.length; r++) {
          const rp = st.ripples[r];
          const age = (now - rp.t) / 1000;
          const front = age * R * 1.25;
          const d = Math.hypot(sx - rp.x, sy - rp.y);
          const band =
            Math.exp(-Math.pow((d - front) / (R * 0.09), 2)) * (1 - age / 1.6);
          if (band > 0.01 && z > -0.2) {
            sx += x * band * R * 0.07;
            sy += y * band * R * 0.07;
            lit += band * 0.9;
            alpha = Math.min(1, alpha + band * 0.6);
          }
        }

        if (st.hover > 0.01 && z > -0.1) {
          const dx = sx - st.px;
          const dy = sy - st.py;
          const d2 = dx * dx + dy * dy;
          if (d2 < rad2 && d2 > 0.01) {
            const d = Math.sqrt(d2);
            const f = (1 - d / rad) * (1 - d / rad) * st.hover * R * 0.09;
            sx += (dx / d) * f;
            sy += (dy / d) * f;
            lit += (1 - d / rad) * st.hover * 0.35;
          }
        }

        const t = smooth(-0.25, 0.7, lit);
        const ci = Math.min(
          colors.length - 1,
          Math.round(t * 13 + Math.max(0, lit - 1.05) * 6)
        );
        const ai = Math.min(4, Math.floor(alpha * 4.999));
        const size =
          base *
          (0.7 + 0.7 * (z * 0.5 + 0.5)) *
          (0.8 + pts[o + 4] * 0.4);
        buckets.add(ci, ai, sx, sy, size);
      }
      buckets.flush(ctx, colors);
    };

    const loop = (now) => {
      draw(now);
      if (running) raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const local = (e) => {
      const r = canvas.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };
    const onDown = (e) => {
      const [x, y] = local(e);
      st.drag = true;
      st.moved = 0;
      st.lx = x;
      st.ly = y;
      st.lt = performance.now();
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch (err) {
        void err;
      }
    };
    const onMove = (e) => {
      const [x, y] = local(e);
      st.px = x;
      st.py = y;
      st.hoverTo = e.pointerType === 'mouse' || st.drag ? 1 : 0;
      if (st.drag) {
        const now = performance.now();
        const dx = x - st.lx;
        const dy = y - st.ly;
        st.moved += Math.abs(dx) + Math.abs(dy);
        st.yaw += dx * 0.008;
        st.pitch = Math.max(-1.1, Math.min(1.1, st.pitch + dy * 0.005));
        const dts = Math.max(0.008, (now - st.lt) / 1000);
        st.vel = st.vel * 0.6 + ((dx * 0.008) / dts) * 0.4;
        st.lx = x;
        st.ly = y;
        st.lt = now;
        if (st.moved > 6) setTouched(true);
      }
    };
    const onUp = (e) => {
      if (!st.drag) return;
      st.drag = false;
      if (st.moved < 6) {
        const [x, y] = local(e);
        st.ripples.push({ x, y, t: performance.now() });
        setTouched(true);
      }
      if (e.pointerType !== 'mouse') st.hoverTo = 0;
      st.vel = Math.max(-4, Math.min(4, st.vel));
    };
    const onLeave = () => {
      st.hoverTo = 0;
    };

    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onUp);
    canvas.addEventListener('pointerleave', onLeave);

    api.current = {
      nudge: (d) => {
        st.vel += d;
        setTouched(true);
      },
      ripple: () => {
        st.ripples.push({ x: W * 0.62, y: H * 0.36, t: performance.now() });
        setTouched(true);
      },
    };

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            resize();
            if (!running) draw(performance.now());
          })
        : null;
    if (ro) ro.observe(wrap);

    const onVis = () => {
      if (document.hidden) stop();
      else if (on) start();
    };
    document.addEventListener('visibilitychange', onVis);

    draw(performance.now());
    if (on) start();

    return () => {
      stop();
      if (ro) ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
      canvas.removeEventListener('pointerleave', onLeave);
    };
  }, [accent, on]);

  return (
    <div
      ref={wrapRef}
      className="relative w-full max-w-[480px] lg:max-w-[530px] aspect-square mx-auto flex items-center justify-center cursor-grab active:cursor-grabbing touch-none outline-none select-none"
      role="img"
      tabIndex={0}
      aria-label={label}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          api.current.nudge(e.key === 'ArrowLeft' ? -1.2 : 1.2);
        } else if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          api.current.ripple();
        }
      }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {!touched && (
        <span className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.08] backdrop-blur-md border border-white/10 text-[11px] font-mono text-gray-400 pointer-events-none transition-all duration-500">
          <i className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
          Drag to spin
        </span>
      )}
    </div>
  );
}

// ============================================================================
// SCROLL-BASED VELOCITY MARQUEE ENGINE (MagicUI style)
// ============================================================================

function wrap(min, max, v) {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
}

function ScrollVelocityRow({ children, baseVelocity = 2, direction = 1, className = '' }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false,
  });

  const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`);
  const directionFactor = useRef(direction);

  useAnimationFrame((t, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

    if (velocityFactor.get() < 0) {
      directionFactor.current = -1 * direction;
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = 1 * direction;
    }

    moveBy += directionFactor.current * moveBy * velocityFactor.get();
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className="flex flex-nowrap overflow-hidden select-none whitespace-nowrap w-full">
      <motion.div className={`flex flex-nowrap shrink-0 items-center ${className}`} style={{ x }}>
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex items-center shrink-0">
            {children}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

// Partner Technology list - Names only, no icons
const PARTNER_TECH_NAMES = [
  'OpenAI',
  'n8n',
  'Retell AI',
  'Workato',
  'LiveKit',
  'Claude',
  'ElevenLabs',
  'Camunda',
];

// Constantly changing subheadings
const ROTATING_SUBHEADINGS = [
  'AI System Automation and Infrastructure',
  'Autonomous Voice Agents & Runtime',
  'Connected Enterprise Workflows',
  'AI Infrastructure at Scale',
];

// ============================================================================
// MAIN HERO SECTION
// ============================================================================
const HeroSection = () => {
  const [subheadingIndex, setSubheadingIndex] = useState(0);

  // Constantly change the subheading
  useEffect(() => {
    const timer = setInterval(() => {
      setSubheadingIndex((prev) => (prev + 1) % ROTATING_SUBHEADINGS.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const handleBuildAISystem = () => {
    window.open('https://cal.com/webs-make/15min', '_blank');
  };

  const handleExploreCapabilities = (e) => {
    e.preventDefault();
    const target =
      document.getElementById('ai-call-center') ||
      document.getElementById('services') ||
      document.getElementById('ai-division');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen w-full bg-[#050505] text-white flex flex-col justify-between overflow-hidden"
    >
      {/* Existing Top Navigation Bar - Intact */}
      <Header />

      {/* Ambient Lighting & Atmosphere */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-emerald-500/[0.04] rounded-full blur-[160px]" />
        <div className="absolute top-1/3 -right-20 w-[650px] h-[650px] bg-teal-500/[0.035] rounded-full blur-[170px]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      {/* Main Hero Content: Adjusted upward for breathing room */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 md:px-12 pt-28 sm:pt-32 md:pt-36 pb-6 lg:pb-8 my-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        
        {/* LEFT COLUMN: Subheading, Heading, Paragraph, Two Buttons */}
        <div className="lg:col-span-6 xl:col-span-6 flex flex-col items-start text-left">
          
          {/* Subheading (Constantly changing text) */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/[0.06] backdrop-blur-md mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <div className="h-4 overflow-hidden relative min-w-[240px]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={subheadingIndex}
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -16, opacity: 0 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="absolute inset-0 text-xs sm:text-[13px] font-mono uppercase tracking-[0.16em] text-emerald-400 font-semibold whitespace-nowrap"
                >
                  {ROTATING_SUBHEADINGS[subheadingIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.08] mb-6">
            We Build AI That Works for Your Business.
          </h1>

          {/* Supporting Paragraph */}
          <p className="text-base sm:text-lg text-gray-400 font-normal leading-relaxed max-w-xl mb-9">
            From intelligent voice agent to connected workflow, we build AI infrastructure that automates operations, scales your business, and makes work simpler.
          </p>

          {/* Two Buttons */}
          <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
            {/* Primary Button */}
            <button
              onClick={handleBuildAISystem}
              type="button"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-gray-100 transition-all duration-300 cursor-pointer shadow-[0_0_24px_rgba(255,255,255,0.2)] active:scale-95"
            >
              <span>Build Your AI System</span>
              <FiArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            {/* Secondary Button */}
            <button
              onClick={handleExploreCapabilities}
              type="button"
              className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-white/20 text-white font-medium text-sm hover:bg-white/10 hover:border-white/40 transition-all duration-200 cursor-pointer active:scale-95"
            >
              Explore Our Capability
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: The Interactive Stipple Orb (shifted upward) */}
        <div className="lg:col-span-6 xl:col-span-6 flex items-center justify-center relative">
          <StippleOrb
            accent="#10b981"
            label="A sphere of stippled dots representing autonomous AI infrastructure"
          />
        </div>
      </div>

      {/* =========================================================================
          DOWNWARD SECTION: Scroll-Based Velocity Marquee for Technology Partners
          ========================================================================= */}
      <div className="relative z-10 w-full pt-4 pb-8 sm:pb-10 border-t border-white/[0.08] bg-[#050505]/60 backdrop-blur-sm flex flex-col items-center">
        
        {/* Micro-label above velocity rows */}
        <div className="mb-3">
          <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.25em] text-gray-500 select-none">
            Build with Leading AI Technology
          </span>
        </div>

        {/* Scroll-Based Velocity Container with side gradient masks */}
        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden py-1">
          <ScrollVelocityRow baseVelocity={-1.5} direction={-1}>
            {PARTNER_TECH_NAMES.map((name, idx) => (
              <span key={idx} className="mx-6 sm:mx-8 md:mx-10 flex items-center gap-6 sm:gap-8 md:gap-10">
                <span className="text-lg sm:text-xl md:text-2xl font-bold tracking-tight text-white/70 hover:text-white transition-colors duration-200 cursor-default">
                  {name}
                </span>
                <span className="text-emerald-400/50 font-mono text-xs sm:text-sm select-none">
                  /
                </span>
              </span>
            ))}
          </ScrollVelocityRow>

          {/* Left and right gradient fade masks */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-20 sm:w-36 bg-gradient-to-r from-[#050505] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-20 sm:w-36 bg-gradient-to-l from-[#050505] to-transparent z-10" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
