import { motion, useScroll, useTransform, useSpring, useMotionValue, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Shield, Users, Zap, MessageSquare,
  BookOpen, Calculator, Wallet, Receipt,
  TrendingUp, Building2, Star, ChevronLeft, ChevronRight,
  ArrowRight, Sparkles
} from 'lucide-react';
import { useState, useRef, useEffect, useCallback } from 'react';

/* ══════════════════════════════════════════════════════
   GALAXY CANVAS — the WOW centerpiece
══════════════════════════════════════════════════════ */
const GalaxyCanvas = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf;
    let t = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Stars
    const stars = Array.from({ length: 220 }, () => ({
      x: Math.random(), y: Math.random(),
      r: Math.random() * 1.4 + 0.2,
      gold: Math.random() > 0.82,
      speed: Math.random() * 0.0004 + 0.0001,
      phase: Math.random() * Math.PI * 2,
    }));

    // Nebula blobs
    const blobs = [
      { cx: 0.25, cy: 0.38, rx: 0.32, ry: 0.22, color: 'rgba(251,191,36,0.045)', rot: 0.3 },
      { cx: 0.72, cy: 0.58, rx: 0.28, ry: 0.18, color: 'rgba(99,102,241,0.04)', rot: -0.2 },
      { cx: 0.5, cy: 0.2, rx: 0.4, ry: 0.15, color: 'rgba(16,185,129,0.025)', rot: 0.1 },
      { cx: 0.8, cy: 0.25, rx: 0.2, ry: 0.28, color: 'rgba(251,191,36,0.03)', rot: 0.5 },
    ];

    const draw = () => {
      t += 0.006;
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      // Nebula blobs
      blobs.forEach(b => {
        ctx.save();
        ctx.translate(b.cx * W, b.cy * H);
        ctx.rotate(b.rot + t * 0.02);
        const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, b.rx * W);
        grad.addColorStop(0, b.color);
        grad.addColorStop(1, 'transparent');
        ctx.scale(1, b.ry / b.rx);
        ctx.beginPath();
        ctx.arc(0, 0, b.rx * W, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.restore();
      });

      // Milky Way band
      const bandGrad = ctx.createLinearGradient(0, H * 0.35, W, H * 0.65);
      bandGrad.addColorStop(0, 'transparent');
      bandGrad.addColorStop(0.3, 'rgba(251,191,36,0.018)');
      bandGrad.addColorStop(0.5, 'rgba(255,255,255,0.022)');
      bandGrad.addColorStop(0.7, 'rgba(251,191,36,0.018)');
      bandGrad.addColorStop(1, 'transparent');
      ctx.save();
      ctx.rotate(-0.12);
      ctx.translate(-W * 0.05, 0);
      ctx.fillStyle = bandGrad;
      ctx.fillRect(-W * 0.1, 0, W * 1.2, H);
      ctx.restore();

      // Stars
      stars.forEach(s => {
        const pulse = 0.55 + 0.45 * Math.sin(t * s.speed * 160 + s.phase);
        ctx.beginPath();
        ctx.arc(s.x * W, s.y * H, s.r * pulse, 0, Math.PI * 2);
        ctx.fillStyle = s.gold
          ? `rgba(251,191,36,${0.5 * pulse})`
          : `rgba(255,255,255,${0.35 * pulse})`;
        ctx.fill();

        // Glow for bright stars
        if (s.r > 1.1 && pulse > 0.8) {
          const g = ctx.createRadialGradient(s.x * W, s.y * H, 0, s.x * W, s.y * H, s.r * 5);
          g.addColorStop(0, s.gold ? 'rgba(251,191,36,0.18)' : 'rgba(255,255,255,0.12)');
          g.addColorStop(1, 'transparent');
          ctx.beginPath();
          ctx.arc(s.x * W, s.y * H, s.r * 5, 0, Math.PI * 2);
          ctx.fillStyle = g;
          ctx.fill();
        }
      });

      // Shooting stars occasionally
      if (Math.sin(t * 0.7) > 0.97) {
        const sx = (Math.sin(t * 3.1) * 0.5 + 0.5) * W;
        const sy = (Math.cos(t * 2.3) * 0.3 + 0.15) * H;
        const len = 80 + Math.abs(Math.sin(t * 5)) * 60;
        const trailGrad = ctx.createLinearGradient(sx, sy, sx + len, sy + len * 0.4);
        trailGrad.addColorStop(0, 'rgba(251,191,36,0.85)');
        trailGrad.addColorStop(1, 'transparent');
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + len, sy + len * 0.4);
        ctx.strokeStyle = trailGrad;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ opacity: 1 }}
    />
  );
};

/* ══════════════════════════════════════════════════════
   FLOATING DUST PARTICLES
══════════════════════════════════════════════════════ */
const DustField = ({ count = 55 }) => {
  const particles = useRef(
    Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      delay: Math.random() * 10,
      dur: Math.random() * 12 + 10,
      gold: Math.random() > 0.65,
      drift: (Math.random() - 0.5) * 30,
    }))
  ).current;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map(p => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.gold
              ? `radial-gradient(circle, #fbbf24, #f59e0b)`
              : `rgba(255,255,255,0.8)`,
            boxShadow: p.gold ? '0 0 4px rgba(251,191,36,0.8)' : 'none',
          }}
          animate={{
            y: [0, -70, 0],
            x: [0, p.drift, 0],
            opacity: [0, p.gold ? 0.9 : 0.4, 0],
            scale: [0.5, 1.8, 0.5],
          }}
          transition={{
            duration: p.dur,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
};

/* ══════════════════════════════════════════════════════
   ORBIT RINGS
══════════════════════════════════════════════════════ */
const OrbitRings = () => (
  <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
    {[500, 680, 880, 1100].map((size, i) => (
      <motion.div
        key={size}
        className="absolute rounded-full"
        style={{
          width: size,
          height: size,
          border: `1px solid rgba(251,191,36,${0.06 - i * 0.012})`,
        }}
        animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
        transition={{ duration: 30 + i * 18, repeat: Infinity, ease: 'linear' }}
      >
        {/* Orbiting dot */}
        <motion.div
          className="absolute rounded-full"
          style={{
            width: i === 0 ? 9 : i === 2 ? 6 : 4,
            height: i === 0 ? 9 : i === 2 ? 6 : 4,
            background: i === 0 ? '#fbbf24' : 'rgba(251,191,36,0.5)',
            top: 0, left: '50%',
            transform: 'translate(-50%, -50%)',
            boxShadow: i === 0 ? '0 0 12px rgba(251,191,36,0.8)' : 'none',
          }}
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2 + i, repeat: Infinity }}
        />
      </motion.div>
    ))}
  </div>
);

/* ══════════════════════════════════════════════════════
   MAGNETIC BUTTON
══════════════════════════════════════════════════════ */
const MagneticButton = ({ children, className, style, to, onClick }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 14 });
  const sy = useSpring(y, { stiffness: 180, damping: 14 });

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.38);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.38);
  };
  const onLeave = () => { x.set(0); y.set(0); };

  const el = (
    <motion.div
      ref={ref}
      style={{ ...style, x: sx, y: sy }}
      className={className}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      whileTap={{ scale: 0.93 }}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
  return to ? <Link to={to}>{el}</Link> : el;
};

/* ══════════════════════════════════════════════════════
   SHIMMER
══════════════════════════════════════════════════════ */
const Shimmer = () => (
  <motion.span
    className="absolute inset-0 rounded-full pointer-events-none"
    style={{ background: 'linear-gradient(110deg, transparent 30%, rgba(255,255,255,0.5) 50%, transparent 70%)' }}
    animate={{ x: ['-120%', '220%'] }}
    transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 1.5 }}
  />
);

/* ══════════════════════════════════════════════════════
   GLITCH TEXT
══════════════════════════════════════════════════════ */
const GlitchText = ({ text, style }) => {
  const [g, setG] = useState(false);
  useEffect(() => {
    const id = setInterval(() => {
      setG(true);
      setTimeout(() => setG(false), 130);
    }, 3500 + Math.random() * 2000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="relative inline-block select-none" style={style}>
      {text}
      {g && <>
        <span className="absolute inset-0" style={{ color: '#ff003c', clipPath: 'inset(20% 0 50% 0)', transform: 'translateX(-5px)', opacity: 0.8 }}>{text}</span>
        <span className="absolute inset-0" style={{ color: '#00ffcc', clipPath: 'inset(52% 0 6% 0)', transform: 'translateX(5px)', opacity: 0.8 }}>{text}</span>
      </>}
    </span>
  );
};

/* ══════════════════════════════════════════════════════
   COUNTER
══════════════════════════════════════════════════════ */
function useCounter(target, trigger) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let v = 0;
    const step = target / 72;
    const id = setInterval(() => {
      v += step;
      if (v >= target) { setN(target); clearInterval(id); }
      else setN(Math.floor(v));
    }, 16);
    return () => clearInterval(id);
  }, [trigger, target]);
  return n;
}

/* ══════════════════════════════════════════════════════
   HERO SECTION
══════════════════════════════════════════════════════ */
const HeroSection = () => {
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 700], [0, 200]);
  const fade = useTransform(scrollY, [0, 450], [1, 0]);

  const [ready, setReady] = useState(false);
  useEffect(() => { const t = setTimeout(() => setReady(true), 400); return () => clearTimeout(t); }, []);
  const c500 = useCounter(500, ready);
  const c10 = useCounter(10, ready);

  const mouseX = useMotionValue(typeof window !== 'undefined' ? window.innerWidth / 2 : 0);
  const mouseY = useMotionValue(typeof window !== 'undefined' ? window.innerHeight / 2 : 0);
  const mX = useSpring(useTransform(mouseX, [0, typeof window !== 'undefined' ? window.innerWidth : 1], [-22, 22]), { stiffness: 50, damping: 18 });
  const mY = useSpring(useTransform(mouseY, [0, typeof window !== 'undefined' ? window.innerHeight : 1], [-14, 14]), { stiffness: 50, damping: 18 });
  const onMove = useCallback((e) => { mouseX.set(e.clientX); mouseY.set(e.clientY); }, []);

  const lines = ['GROW YOUR', 'BUSINESS WITH', 'PREMIUM', 'ACCOUNTING'];

  return (
    <section
      data-testid="hero-section"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: '#03030a' }}
      onMouseMove={onMove}
    >
      {/* Galaxy canvas background */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <GalaxyCanvas />
      </motion.div>

      {/* Orbit rings centred on mascot side */}
      <div className="absolute inset-0" style={{ left: '45%' }}>
        <OrbitRings />
      </div>

      <DustField count={60} />

      {/* Deep vignette */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 80% 80% at 30% 50%, transparent 30%, rgba(3,3,10,0.7) 100%)',
      }} />

      {/* Bottom atmosphere gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none"
        style={{ background: 'linear-gradient(to top, #03030a 0%, transparent 100%)' }} />

      <motion.div
        className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-14 py-36"
        style={{ opacity: fade }}
      >
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* ── LEFT CONTENT ── */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -28, scale: 0.75 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, type: 'spring', stiffness: 110 }}
              className="inline-flex items-center gap-2 mb-10 px-5 py-2.5 rounded-full"
              style={{
                background: 'rgba(251,191,36,0.07)',
                border: '1px solid rgba(251,191,36,0.28)',
                backdropFilter: 'blur(12px)',
              }}
            >
              <motion.span animate={{ rotate: 360 }} transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}>
                <Sparkles className="w-4 h-4 text-amber-400" />
              </motion.span>
              <span className="text-amber-400 text-xs font-bold tracking-[0.2em] uppercase">HMRC Compliant Services</span>
            </motion.div>

            {/* Headline — line-by-line reveal */}
            <div style={{ fontFamily: "'Bebas Neue', Impact, sans-serif", fontSize: 'clamp(3.2rem, 7.5vw, 5.8rem)', lineHeight: 1.01 }} className="mb-7">
              {lines.map((line, li) => (
                <div key={li} style={{ overflow: 'hidden' }}>
                  <motion.div
                    initial={{ y: '115%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.9, delay: 0.1 + li * 0.14, ease: [0.16, 1, 0.3, 1] }}
                    style={li === 2 ? {
                      background: 'linear-gradient(125deg, #fbbf24 0%, #fde68a 40%, #f59e0b 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      filter: 'drop-shadow(0 0 28px rgba(251,191,36,0.6))',
                    } : { color: '#f8f8ff' }}
                  >
                    {line}
                  </motion.div>
                </div>
              ))}
            </div>

            {/* Sub */}
            <motion.p
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.85, duration: 0.7 }}
              className="text-lg leading-relaxed mb-10 max-w-md"
              style={{ color: 'rgba(255,255,255,0.48)', fontFamily: "'DM Sans', sans-serif" }}
            >
              Modern accounting solutions helping UK businesses stay compliant, save time, and grow confidently.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.05, duration: 0.6 }}
              className="flex flex-wrap gap-4 mb-16"
            >
              <MagneticButton
                to="/contact"
                className="relative px-9 py-4 rounded-full font-bold text-sm tracking-[0.15em] uppercase cursor-pointer overflow-hidden inline-flex items-center gap-2"
                style={{
                  background: 'linear-gradient(125deg, #fbbf24, #f59e0b)',
                  color: '#03030a',
                  fontFamily: "'DM Sans', sans-serif",
                  boxShadow: '0 0 40px rgba(251,191,36,0.45), inset 0 1px 0 rgba(255,255,255,0.3)',
                }}
              >
                <Shimmer />
                Book Free Consultation
              </MagneticButton>

              <MagneticButton
                to="/services"
                className="px-9 py-4 rounded-full font-bold text-sm tracking-[0.15em] uppercase cursor-pointer inline-flex items-center gap-2"
                style={{
                  border: '1px solid rgba(255,255,255,0.16)',
                  color: 'rgba(255,255,255,0.65)',
                  background: 'rgba(255,255,255,0.04)',
                  backdropFilter: 'blur(8px)',
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                See Our Services
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>
            </motion.div>

            {/* Stats */}
            <div className="flex gap-10 flex-wrap">
              {[
                { val: c500, suf: '+', label: 'Happy Clients' },
                { val: c10, suf: '+', label: 'Years Experience' },
                { val: '5.0', suf: '★', label: 'Star Rating' },
              ].map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.4 + i * 0.12 }}
                  whileHover={{ y: -5 }}
                  className="cursor-default"
                >
                  <div style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: '2.4rem',
                    lineHeight: 1,
                    color: '#fbbf24',
                    textShadow: '0 0 20px rgba(251,191,36,0.55)',
                  }}>
                    {s.val}{s.suf}
                  </div>
                  <div className="text-xs tracking-[0.15em] uppercase mt-1.5" style={{ color: 'rgba(255,255,255,0.32)' }}>{s.label}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ── RIGHT — MASCOT with parallax ── */}
          <motion.div
            initial={{ opacity: 0, x: 90 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:flex justify-center items-center"
          >
            <motion.div style={{ x: mX, y: mY }}>
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                whileHover={{ scale: 1.04 }}
                className="relative"
              >
                {/* Amber nebula glow */}
                <motion.div className="absolute rounded-full pointer-events-none" style={{
                  inset: '-20%',
                  background: 'radial-gradient(circle, rgba(251,191,36,0.22) 0%, rgba(251,191,36,0.06) 45%, transparent 70%)',
                  filter: 'blur(30px)',
                }}
                  animate={{ scale: [1, 1.25, 1], opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
                {/* Blue secondary glow */}
                <motion.div className="absolute rounded-full pointer-events-none" style={{
                  inset: '-35%',
                  background: 'radial-gradient(circle, rgba(99,102,241,0.1) 0%, transparent 65%)',
                  filter: 'blur(50px)',
                }}
                  animate={{ scale: [1.2, 1.6, 1.2], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 7, repeat: Infinity, delay: 1.5 }}
                />

                <img
                  src="/Hope_Mascot.png"
                  alt="Hope Accountancy Mascot"
                  style={{
                    width: 450, maxWidth: '100%', position: 'relative',
                    filter: 'drop-shadow(0 30px 90px rgba(0,0,0,0.75)) drop-shadow(0 0 40px rgba(251,191,36,0.15))',
                  }}
                />

                {/* Floating badges */}
                {[
                  { label: '✓ HMRC', top: '6%', right: '0%', delay: 0 },
                  { label: '500+ Clients', bottom: '26%', left: '-14%', delay: 0.25 },
                  { label: '⭐ 5.0 Rating', top: '40%', right: '-16%', delay: 0.5 },
                  { label: '10+ Years', bottom: '8%', right: '5%', delay: 0.75 },
                ].map(b => (
                  <motion.div
                    key={b.label}
                    className="absolute px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap"
                    style={{
                      top: b.top, bottom: b.bottom, left: b.left, right: b.right,
                      background: 'rgba(3,3,10,0.8)',
                      border: '1px solid rgba(251,191,36,0.38)',
                      color: '#fbbf24',
                      backdropFilter: 'blur(16px)',
                      boxShadow: '0 4px 20px rgba(251,191,36,0.15)',
                    }}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
                    transition={{
                      opacity: { delay: 1.8 + b.delay, duration: 0.4 },
                      scale: { delay: 1.8 + b.delay, type: 'spring', stiffness: 200 },
                      y: { duration: 3.8 + b.delay, repeat: Infinity, delay: b.delay, ease: 'easeInOut' },
                    }}
                  >
                    {b.label}
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
        animate={{ y: [0, 12, 0], opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 2.4, repeat: Infinity }}
      >
        <span className="text-xs tracking-[0.2em] uppercase" style={{ color: 'rgba(255,255,255,0.25)', fontFamily: "'DM Sans', sans-serif" }}>Scroll</span>
        <div className="w-px h-12" style={{ background: 'linear-gradient(to bottom, rgba(251,191,36,0.8), transparent)' }} />
      </motion.div>
    </section>
  );
};

/* ══════════════════════════════════════════════════════
   TRUST STRIP
══════════════════════════════════════════════════════ */
const TrustStripSection = () => {
  const items = [
    { icon: Shield, label: 'HMRC Compliant', desc: 'Fully regulated' },
    { icon: Users, label: 'Dedicated Accountant', desc: 'Personal support' },
    { icon: Zap, label: 'Fast Response', desc: 'Same-day replies' },
    { icon: MessageSquare, label: 'Transparent', desc: 'No hidden fees' },
  ];

  return (
    <section data-testid="trust-strip-section" className="py-20" style={{ background: '#060610' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-14">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 44, rotateX: 18 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.11, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -9, scale: 1.04 }}
              data-testid={`trust-item-${i}`}
              className="p-6 rounded-2xl text-center cursor-default group"
              style={{
                background: 'rgba(255,255,255,0.025)',
                border: '1px solid rgba(255,255,255,0.055)',
                backdropFilter: 'blur(8px)',
                transition: 'border-color 0.35s, box-shadow 0.35s',
              }}
            >
              <motion.div
                className="w-14 h-14 mx-auto mb-4 rounded-2xl flex items-center justify-center"
                style={{ background: 'rgba(251,191,36,0.07)', border: '1px solid rgba(251,191,36,0.14)' }}
                whileHover={{ rotate: [-8, 12, -6, 0], scale: 1.2 }}
                transition={{ duration: 0.45 }}
              >
                <item.icon className="w-6 h-6 text-amber-400" />
              </motion.div>
              <h3 className="font-bold text-white mb-1 text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>{item.label}</h3>
              <p className="text-xs" style={{ color: 'rgba(255,255,255,0.38)' }}>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════════════════
   SERVICES
══════════════════════════════════════════════════════ */
const ServicesSection = () => {
  const scrollRef = useRef(null);
  const [canL, setCanL] = useState(false);
  const [canR, setCanR] = useState(true);

  const services = [
    { icon: BookOpen, title: 'Bookkeeping', desc: 'Accurate financial records maintained monthly with cloud-based solutions.', accent: '#10b981' },
    { icon: Calculator, title: 'Tax Returns', desc: 'Personal and business tax returns filed accurately and on time.', accent: '#3b82f6' },
    { icon: Wallet, title: 'Payroll Services', desc: 'Complete payroll management including RTI submissions to HMRC.', accent: '#a855f7' },
    { icon: Receipt, title: 'VAT Returns', desc: 'Quarterly VAT calculations and submissions handled efficiently.', accent: '#fbbf24' },
    { icon: TrendingUp, title: 'Tax Planning', desc: 'Strategic advice to minimize tax liability legally and ethically.', accent: '#ef4444' },
    { icon: Building2, title: 'Company Accounts', desc: 'Annual accounts preparation and Companies House filing.', accent: '#06b6d4' },
  ];

  const scroll = (dir) => scrollRef.current?.scrollBy({ left: dir === 'left' ? -340 : 340, behavior: 'smooth' });
  const onScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanL(scrollLeft > 0);
    setCanR(scrollLeft < scrollWidth - clientWidth - 10);
  };

  return (
    <section data-testid="services-section" className="py-28 overflow-hidden" style={{ background: '#03030a' }}>
      {/* Section nebula */}
      <div className="absolute left-0 top-0 w-full h-full pointer-events-none overflow-hidden">
        <div style={{
          position: 'absolute', left: '-10%', top: '20%',
          width: '45%', height: '60%',
          background: 'radial-gradient(ellipse, rgba(251,191,36,0.04) 0%, transparent 65%)',
          filter: 'blur(40px)',
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-14 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex justify-between items-end mb-14"
        >
          <div>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="h-px mb-5 origin-left"
              style={{ width: 90, background: 'linear-gradient(to right, #fbbf24, transparent)' }}
            />
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 }}>
              <span className="text-amber-400 text-xs font-bold tracking-[0.22em] uppercase mb-3 block">Our Services</span>
              <h2 className="font-black text-4xl md:text-5xl text-white leading-none" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                PREMIUM ACCOUNTING<br />
                <GlitchText text="SOLUTIONS" style={{ color: '#fbbf24', textShadow: '0 0 30px rgba(251,191,36,0.5)' }} />
              </h2>
            </motion.div>
          </div>

          <div className="flex gap-3">
            {[{ dir: 'left', Icon: ChevronLeft, can: canL }, { dir: 'right', Icon: ChevronRight, can: canR }].map(({ dir, Icon, can }) => (
              <motion.button
                key={dir}
                onClick={() => scroll(dir)}
                disabled={!can}
                whileHover={can ? { scale: 1.14 } : {}}
                whileTap={can ? { scale: 0.88 } : {}}
                data-testid={`services-scroll-${dir}`}
                className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{
                  background: can ? 'linear-gradient(135deg, #fbbf24, #f59e0b)' : 'rgba(255,255,255,0.04)',
                  color: can ? '#03030a' : 'rgba(255,255,255,0.14)',
                  cursor: can ? 'pointer' : 'not-allowed',
                  border: can ? 'none' : '1px solid rgba(255,255,255,0.07)',
                  boxShadow: can ? '0 0 24px rgba(251,191,36,0.45)' : 'none',
                }}
              >
                <Icon className="w-5 h-5" />
              </motion.button>
            ))}
          </div>
        </motion.div>

        <div
          ref={scrollRef}
          onScroll={onScroll}
          className="flex gap-5 overflow-x-auto pb-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 55, scale: 0.88 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.09, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -12, borderColor: s.accent, boxShadow: `0 24px 70px ${s.accent}25` }}
              data-testid={`service-card-${i}`}
              className="flex-shrink-0 w-72 p-7 rounded-2xl cursor-default relative overflow-hidden"
              style={{
                background: 'rgba(255,255,255,0.026)',
                border: '1px solid rgba(255,255,255,0.065)',
                backdropFilter: 'blur(10px)',
                transition: 'border-color 0.3s, box-shadow 0.3s',
              }}
            >
              {/* Card top glow line */}
              <motion.div
                className="absolute top-0 left-0 h-px"
                style={{ background: `linear-gradient(to right, transparent, ${s.accent}, transparent)` }}
                initial={{ width: 0, left: '50%' }}
                whileInView={{ width: '100%', left: '0%' }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.09, duration: 0.8 }}
              />

              <motion.div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                style={{ background: `${s.accent}12`, border: `1px solid ${s.accent}22` }}
                whileHover={{ rotate: 15, scale: 1.25 }}
                transition={{ type: 'spring', stiffness: 280 }}
              >
                <s.icon className="w-7 h-7" style={{ color: s.accent }} />
              </motion.div>

              <h3 className="font-bold text-xl text-white mb-3" style={{ fontFamily: "'DM Sans', sans-serif" }}>{s.title}</h3>
              <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(255,255,255,0.38)' }}>{s.desc}</p>

              <Link to="/services">
                <motion.span
                  className="inline-flex items-center gap-2 text-sm font-semibold"
                  style={{ color: s.accent }}
                  whileHover={{ x: 7 }}
                  transition={{ type: 'spring', stiffness: 380 }}
                >
                  Learn More <ArrowRight className="w-4 h-4" />
                </motion.span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════════════════
   WHY CHOOSE US
══════════════════════════════════════════════════════ */
const WhyChooseUsSection = () => {
  const benefits = [
    'Over 10 years of experience in UK accounting',
    'Dedicated accountant for personalized support',
    'Cloud-based solutions for real-time access',
    'Competitive and transparent pricing',
    'Proactive tax planning advice',
    'Quick response times guaranteed',
  ];

  return (
    <section data-testid="why-choose-section" className="py-28 relative overflow-hidden" style={{ background: '#060610' }}>
      {/* Right nebula */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(251,191,36,0.06) 0%, transparent 65%)', filter: 'blur(40px)' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-14 relative z-10">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -55 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-amber-400 text-xs font-bold tracking-[0.22em] uppercase mb-4 block">Why Choose Us</span>
            <h2 className="font-black text-4xl md:text-5xl text-white mb-6 leading-none" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
              PREMIUM SERVICE<br />
              <span style={{ color: '#fbbf24', textShadow: '0 0 30px rgba(251,191,36,0.45)' }}>YOU CAN TRUST</span>
            </h2>
            <p className="text-lg mb-12 leading-relaxed" style={{ color: 'rgba(255,255,255,0.42)', fontFamily: "'DM Sans', sans-serif" }}>
              We combine expertise with personalized attention to deliver exceptional accounting services that help your business succeed.
            </p>

            <ul className="space-y-5">
              {benefits.map((b, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -28 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.09, duration: 0.55 }}
                  whileHover={{ x: 8 }}
                  className="flex items-center gap-4 cursor-default"
                >
                  <motion.div
                    className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, #fbbf24, #f59e0b)', boxShadow: '0 0 10px rgba(251,191,36,0.4)' }}
                    initial={{ scale: 0, rotate: -160 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.18 + i * 0.09, type: 'spring', stiffness: 200 }}
                  >
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="#03030a">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </motion.div>
                  <span className="text-sm" style={{ color: 'rgba(255,255,255,0.62)', fontFamily: "'DM Sans', sans-serif" }}>{b}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 55 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden" style={{ height: 460 }}>
              <img
                src="https://images.unsplash.com/photo-1631248119882-c30225ac9904?crop=entropy&cs=srgb&fm=jpg&q=85"
                alt="Modern office"
                className="w-full h-full object-cover"
                style={{ filter: 'brightness(0.15) saturate(0.2)' }}
              />
              {/* Space grid */}
              <div className="absolute inset-0" style={{
                backgroundImage: 'linear-gradient(rgba(251,191,36,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(251,191,36,0.035) 1px, transparent 1px)',
                backgroundSize: '44px 44px',
              }} />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(6,6,16,1) 0%, rgba(6,6,16,0.4) 50%, transparent 100%)' }} />
            </div>

            <motion.div
              data-testid="rating-card"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.45 }}
              whileHover={{ y: -8 }}
              className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl"
              style={{
                background: 'rgba(6,6,16,0.92)',
                border: '1px solid rgba(251,191,36,0.2)',
                backdropFilter: 'blur(24px)',
                boxShadow: '0 24px 80px rgba(0,0,0,0.6)',
              }}
            >
              <div className="flex gap-1.5 mb-2">
                {[1,2,3,4,5].map((s, si) => (
                  <motion.div
                    key={s}
                    initial={{ opacity: 0, scale: 0, rotate: -20 }}
                    whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.65 + si * 0.08, type: 'spring', stiffness: 280 }}
                  >
                    <Star className="w-6 h-6 text-amber-400" fill="currentColor" />
                  </motion.div>
                ))}
              </div>
              <p className="text-3xl font-black mb-1" style={{ color: '#fbbf24', fontFamily: "'Bebas Neue', sans-serif", textShadow: '0 0 20px rgba(251,191,36,0.4)' }}>
                5.0 AVERAGE RATING
              </p>
              <div className="flex items-center gap-3 mt-4">
                <div className="flex -space-x-2">
                  {['JD', 'SK', 'AM', 'RB'].map((init, ii) => (
                    <motion.div
                      key={ii}
                      initial={{ x: -16, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.85 + ii * 0.07 }}
                      className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold border-2"
                      style={{ background: '#0f1f3d', color: '#fbbf24', borderColor: '#060610' }}
                    >
                      {init}
                    </motion.div>
                  ))}
                </div>
                <span className="text-xs" style={{ color: 'rgba(255,255,255,0.38)', fontFamily: "'DM Sans', sans-serif" }}>500+ Happy Clients</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════════════════
   TESTIMONIALS
══════════════════════════════════════════════════════ */
const TestimonialsSection = () => {
  const testimonials = [
    { name: 'Sarah Mitchell', role: 'Restaurant Owner', initials: 'SM', accent: '#10b981', quote: 'Hope Accountancy has been instrumental in managing our finances. Their expertise saved us thousands in taxes.' },
    { name: 'David Chen', role: 'E-commerce Entrepreneur', initials: 'DC', accent: '#3b82f6', quote: 'Professional, responsive, truly understanding of online business needs. VAT returns handled flawlessly.' },
    { name: 'Emma Thompson', role: 'Freelance Consultant', initials: 'ET', accent: '#fbbf24', quote: 'As a freelancer I needed personalized service. Hope provides exactly that — dedicated and thorough.' },
  ];

  return (
    <section data-testid="testimonials-section" className="py-28 relative overflow-hidden" style={{ background: '#03030a' }}>
      {/* Center nebula */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{ width: 700, height: 500, background: 'radial-gradient(ellipse, rgba(251,191,36,0.04) 0%, transparent 65%)', filter: 'blur(50px)' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-14 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-18"
          style={{ marginBottom: '4.5rem' }}
        >
          <span className="text-amber-400 text-xs font-bold tracking-[0.22em] uppercase mb-4 block">Client Stories</span>
          <h2 className="font-black text-4xl md:text-5xl text-white" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
            WHAT OUR <span style={{ color: '#fbbf24', textShadow: '0 0 28px rgba(251,191,36,0.45)' }}>CLIENTS</span> SAY
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.17, duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -12, borderColor: t.accent, boxShadow: `0 24px 70px ${t.accent}18` }}
              data-testid={`testimonial-card-${i}`}
              className="p-7 rounded-2xl relative overflow-hidden cursor-default"
              style={{
                background: 'rgba(255,255,255,0.025)',
                border: '1px solid rgba(255,255,255,0.06)',
                backdropFilter: 'blur(10px)',
                transition: 'border-color 0.3s, box-shadow 0.3s',
              }}
            >
              <motion.div
                className="absolute top-0 left-0 h-px"
                style={{ background: `linear-gradient(to right, ${t.accent}, transparent)` }}
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.17, duration: 1 }}
              />

              <div className="flex gap-1 mb-5">
                {[1,2,3,4,5].map(s => (
                  <motion.div key={s} whileHover={{ scale: 1.5, rotate: 15 }}>
                    <Star className="w-4 h-4 text-amber-400" fill="currentColor" />
                  </motion.div>
                ))}
              </div>

              <p className="text-sm leading-relaxed mb-6 italic" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: "'DM Sans', sans-serif" }}>"{t.quote}"</p>

              <div className="flex items-center gap-3">
                <motion.div
                  className="w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                  style={{ background: `${t.accent}14`, color: t.accent, border: `1px solid ${t.accent}28` }}
                  whileHover={{ rotate: 12, scale: 1.14 }}
                >
                  {t.initials}
                </motion.div>
                <div>
                  <p className="font-bold text-white text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>{t.name}</p>
                  <p className="text-xs" style={{ color: 'rgba(255,255,255,0.32)' }}>{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════════════════
   CTA — SUPERNOVA SECTION
══════════════════════════════════════════════════════ */
const CTASection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const glowScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.6, 1.2, 0.8]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.4, 1], [0, 1, 0.5]);

  const lines = ['LET US HANDLE YOUR', 'ACCOUNTING', 'WHILE YOU GROW'];

  return (
    <section ref={ref} data-testid="cta-section" className="py-36 relative overflow-hidden" style={{ background: '#060610' }}>
      <GalaxyCanvas />
      <DustField count={40} />

      {/* Supernova glow — scale on scroll */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ scale: glowScale, opacity: glowOpacity }}
      >
        <div style={{
          width: 1000, height: 1000,
          background: 'radial-gradient(circle, rgba(251,191,36,0.1) 0%, rgba(251,191,36,0.03) 35%, transparent 65%)',
          borderRadius: '50%',
          filter: 'blur(10px)',
        }} />
      </motion.div>

      {/* Rotating dashed border */}
      <motion.div
        className="absolute inset-16 rounded-3xl pointer-events-none"
        style={{ border: '1px dashed rgba(251,191,36,0.1)' }}
        animate={{ opacity: [0.4, 0.9, 0.4] }}
        transition={{ duration: 3.5, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 44 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Spinning glow icon */}
          <motion.div
            className="w-18 h-18 mx-auto mb-10 rounded-full flex items-center justify-center"
            style={{
              width: 72, height: 72,
              background: 'rgba(251,191,36,0.07)',
              border: '1px solid rgba(251,191,36,0.22)',
            }}
            animate={{
              rotate: 360,
              boxShadow: [
                '0 0 0px rgba(251,191,36,0.2)',
                '0 0 50px rgba(251,191,36,0.65)',
                '0 0 0px rgba(251,191,36,0.2)',
              ],
            }}
            transition={{
              rotate: { duration: 9, repeat: Infinity, ease: 'linear' },
              boxShadow: { duration: 2.5, repeat: Infinity },
            }}
          >
            <TrendingUp className="w-7 h-7 text-amber-400" />
          </motion.div>

          {/* Headline */}
          <div className="mb-7" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2.6rem, 6.5vw, 5.2rem)', lineHeight: 1.04 }}>
            {lines.map((line, li) => (
              <div key={li} style={{ overflow: 'hidden' }}>
                <motion.div
                  initial={{ y: '115%' }}
                  whileInView={{ y: '0%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.88, delay: li * 0.13, ease: [0.16, 1, 0.3, 1] }}
                  style={li === 1 ? {
                    color: '#fbbf24',
                    textShadow: '0 0 50px rgba(251,191,36,0.55)',
                    filter: 'drop-shadow(0 0 20px rgba(251,191,36,0.4))',
                  } : { color: '#f8f8ff' }}
                >
                  {line}
                </motion.div>
              </div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.55 }}
            className="text-lg mb-12"
            style={{ color: 'rgba(255,255,255,0.38)', fontFamily: "'DM Sans', sans-serif" }}
          >
            Join 500+ UK businesses who trust Hope Accountancy for their financial success
          </motion.p>

          <MagneticButton
            to="/contact"
            data-testid="cta-consultation-btn"
            className="relative px-12 py-5 rounded-full font-bold text-sm tracking-[0.16em] uppercase inline-flex items-center gap-3 cursor-pointer overflow-hidden"
            style={{
              background: 'linear-gradient(125deg, #fbbf24, #f59e0b)',
              color: '#03030a',
              fontFamily: "'DM Sans', sans-serif",
              boxShadow: '0 0 60px rgba(251,191,36,0.45), inset 0 1px 0 rgba(255,255,255,0.35)',
            }}
          >
            <Shimmer />
            Book Free Consultation
            <motion.span animate={{ x: [0, 7, 0] }} transition={{ duration: 1.3, repeat: Infinity, ease: 'easeInOut' }}>
              <ArrowRight className="w-5 h-5" />
            </motion.span>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════════════════
   MAIN EXPORT
══════════════════════════════════════════════════════ */
export default function HomePage() {
  // Load fonts
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;500;600;700;800&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }, []);

  return (
    <main data-testid="home-page" style={{ background: '#03030a' }}>
      <HeroSection />
      <TrustStripSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <CTASection />
    </main>
  );
}