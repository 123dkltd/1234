import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, BriefcaseBusiness, HeartHandshake, Sparkles, Target, Users } from 'lucide-react';
import { useEffect, useRef, useState, useCallback } from 'react';

/* ══════════════════════════════════════════════════════
   GALAXY CANVAS
══════════════════════════════════════════════════════ */
const GalaxyCanvas = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf, t = 0;
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener('resize', resize);

    const stars = Array.from({ length: 200 }, () => ({
      x: Math.random(), y: Math.random(),
      r: Math.random() * 1.4 + 0.2,
      gold: Math.random() > 0.82,
      speed: Math.random() * 0.0004 + 0.0001,
      phase: Math.random() * Math.PI * 2,
    }));

    const blobs = [
      { cx: 0.2, cy: 0.4, rx: 0.35, ry: 0.25, color: 'rgba(251,191,36,0.045)', rot: 0.3 },
      { cx: 0.75, cy: 0.6, rx: 0.3, ry: 0.2, color: 'rgba(99,102,241,0.035)', rot: -0.2 },
      { cx: 0.5, cy: 0.15, rx: 0.45, ry: 0.18, color: 'rgba(16,185,129,0.025)', rot: 0.1 },
    ];

    const draw = () => {
      t += 0.005;
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      blobs.forEach(b => {
        ctx.save();
        ctx.translate(b.cx * W, b.cy * H);
        ctx.rotate(b.rot + t * 0.015);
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

      stars.forEach(s => {
        const pulse = 0.55 + 0.45 * Math.sin(t * s.speed * 160 + s.phase);
        ctx.beginPath();
        ctx.arc(s.x * W, s.y * H, s.r * pulse, 0, Math.PI * 2);
        ctx.fillStyle = s.gold
          ? `rgba(251,191,36,${0.5 * pulse})`
          : `rgba(255,255,255,${0.3 * pulse})`;
        ctx.fill();
        if (s.r > 1.1 && pulse > 0.8) {
          const g = ctx.createRadialGradient(s.x * W, s.y * H, 0, s.x * W, s.y * H, s.r * 5);
          g.addColorStop(0, s.gold ? 'rgba(251,191,36,0.18)' : 'rgba(255,255,255,0.1)');
          g.addColorStop(1, 'transparent');
          ctx.beginPath();
          ctx.arc(s.x * W, s.y * H, s.r * 5, 0, Math.PI * 2);
          ctx.fillStyle = g;
          ctx.fill();
        }
      });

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

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
};

/* ══════════════════════════════════════════════════════
   DUST FIELD
══════════════════════════════════════════════════════ */
const DustField = ({ count = 45 }) => {
  const particles = useRef(
    Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      delay: Math.random() * 10,
      dur: Math.random() * 12 + 10,
      gold: Math.random() > 0.6,
      drift: (Math.random() - 0.5) * 28,
    }))
  ).current;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map(p => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`, top: `${p.y}%`,
            width: p.size, height: p.size,
            background: p.gold ? '#fbbf24' : 'rgba(255,255,255,0.7)',
            boxShadow: p.gold ? '0 0 4px rgba(251,191,36,0.7)' : 'none',
          }}
          animate={{ y: [0, -65, 0], x: [0, p.drift, 0], opacity: [0, p.gold ? 0.85 : 0.38, 0], scale: [0.5, 1.7, 0.5] }}
          transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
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
    {[400, 580, 780].map((size, i) => (
      <motion.div
        key={size}
        className="absolute rounded-full"
        style={{ width: size, height: size, border: `1px solid rgba(251,191,36,${0.07 - i * 0.015})` }}
        animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
        transition={{ duration: 28 + i * 16, repeat: Infinity, ease: 'linear' }}
      >
        <motion.div
          className="absolute rounded-full"
          style={{ width: i === 0 ? 8 : 5, height: i === 0 ? 8 : 5, background: i === 0 ? '#fbbf24' : 'rgba(251,191,36,0.5)', top: 0, left: '50%', transform: 'translate(-50%, -50%)', boxShadow: i === 0 ? '0 0 10px rgba(251,191,36,0.9)' : 'none' }}
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2 + i, repeat: Infinity }}
        />
      </motion.div>
    ))}
  </div>
);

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
   GLITCH TEXT
══════════════════════════════════════════════════════ */
const GlitchText = ({ text, style }) => {
  const [g, setG] = useState(false);
  useEffect(() => {
    const id = setInterval(() => { setG(true); setTimeout(() => setG(false), 130); }, 4000 + Math.random() * 2000);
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
   SHIMMER BUTTON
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
   STATS DATA
══════════════════════════════════════════════════════ */
const statsData = [
  { number: 500, suffix: '+', label: 'businesses supported', accent: '#fbbf24' },
  { number: 10, suffix: '+', label: 'years experience', accent: '#10b981' },
  { number: 98, suffix: '%', label: 'retention rate', accent: '#3b82f6' },
  { number: 24, suffix: 'h', label: 'fast response time', accent: '#a855f7' },
];

const StatsSection = () => {
  const [trigger, setTrigger] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) setTrigger(true); }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const c0 = useCounter(500, trigger);
  const c1 = useCounter(10, trigger);
  const c2 = useCounter(98, trigger);
  const c3 = useCounter(24, trigger);
  const counts = [c0, c1, c2, c3];

  return (
    <section ref={ref} className="py-24 relative overflow-hidden" style={{ background: '#060610' }}>
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 50% at 50% 50%, rgba(251,191,36,0.04) 0%, transparent 70%)' }} />
      <DustField count={25} />
      <div className="max-w-7xl mx-auto px-6 lg:px-14 relative z-10">
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-5">
          {statsData.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 44, scale: 0.88 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -9, borderColor: item.accent, boxShadow: `0 20px 60px ${item.accent}20` }}
              className="p-8 rounded-2xl text-center relative overflow-hidden cursor-default"
              style={{ background: 'rgba(255,255,255,0.026)', border: '1px solid rgba(255,255,255,0.065)', backdropFilter: 'blur(10px)', transition: 'border-color 0.3s, box-shadow 0.3s' }}
            >
              <motion.div
                className="absolute top-0 left-0 h-px w-full"
                style={{ background: `linear-gradient(to right, transparent, ${item.accent}, transparent)` }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.1 }}
              />
              <div className="font-black text-5xl mb-3" style={{ fontFamily: "'Bebas Neue', sans-serif", color: item.accent, textShadow: `0 0 20px ${item.accent}55` }}>
                {counts[i]}{item.suffix}
              </div>
              <div className="text-xs uppercase tracking-[0.18em]" style={{ color: 'rgba(255,255,255,0.38)', fontFamily: "'DM Sans', sans-serif" }}>{item.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════════════════
   VALUES DATA
══════════════════════════════════════════════════════ */
const values = [
  { icon: HeartHandshake, title: 'Real partnership', desc: 'We work like a dependable finance partner, not just a yearly filing service.', accent: '#fbbf24' },
  { icon: Target, title: 'Clear execution', desc: 'Timelines, deliverables and communication stay simple and visible.', accent: '#10b981' },
  { icon: BadgeCheck, title: 'Reliable compliance', desc: 'Accuracy matters because accounting mistakes damage trust and momentum.', accent: '#3b82f6' },
  { icon: Sparkles, title: 'Modern service', desc: 'Digital workflows and clean reporting reduce friction for busy teams.', accent: '#a855f7' },
];

/* ══════════════════════════════════════════════════════
   MAIN ABOUT PAGE
══════════════════════════════════════════════════════ */
export default function AboutPage() {
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;500;600;700;800&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }, []);

  const mouseX = useMotionValue(typeof window !== 'undefined' ? window.innerWidth / 2 : 0);
  const mouseY = useMotionValue(typeof window !== 'undefined' ? window.innerHeight / 2 : 0);
  const onMove = useCallback((e) => { mouseX.set(e.clientX); mouseY.set(e.clientY); }, []);

  return (
    <main data-testid="about-page" style={{ background: '#03030a' }}>

      {/* ── HERO ── */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{ background: '#03030a' }}
        onMouseMove={onMove}
      >
        <GalaxyCanvas />
        <OrbitRings />
        <DustField count={55} />

        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 75% 75% at 50% 50%, transparent 30%, rgba(3,3,10,0.75) 100%)' }} />
        <div className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none" style={{ background: 'linear-gradient(to top, #03030a, transparent)' }} />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-14 py-36">
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, type: 'spring', stiffness: 110 }}
            className="inline-flex items-center gap-2 mb-10 px-5 py-2.5 rounded-full"
            style={{ background: 'rgba(251,191,36,0.07)', border: '1px solid rgba(251,191,36,0.28)', backdropFilter: 'blur(12px)' }}
          >
            <motion.span animate={{ rotate: 360 }} transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}>
              <Sparkles className="w-4 h-4 text-amber-400" />
            </motion.span>
            <span className="text-amber-400 text-xs font-bold tracking-[0.2em] uppercase">About 123 Tax Accountant</span>
          </motion.div>

          <div style={{ fontFamily: "'Bebas Neue', Impact, sans-serif", fontSize: 'clamp(2.8rem, 6.5vw, 5.2rem)', lineHeight: 1.02 }} className="mb-8 max-w-4xl">
            {['BUILT FOR BUSINESSES', 'THAT WANT', 'CLARITY & CALMER FINANCES'].map((line, li) => (
              <div key={li} style={{ overflow: 'hidden' }}>
                <motion.div
                  initial={{ y: '115%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.9, delay: 0.1 + li * 0.14, ease: [0.16, 1, 0.3, 1] }}
                  style={li === 2 ? {
                    background: 'linear-gradient(125deg, #fbbf24 0%, #fde68a 45%, #f59e0b 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    filter: 'drop-shadow(0 0 24px rgba(251,191,36,0.55))',
                  } : { color: '#f8f8ff' }}
                >
                  {line}
                </motion.div>
              </div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.75, duration: 0.7 }}
            className="text-lg leading-relaxed max-w-2xl mb-10"
            style={{ color: 'rgba(255,255,255,0.45)', fontFamily: "'DM Sans', sans-serif" }}
          >
            This page now follows the same premium animated theme as the home page so the brand feels consistent from first click to enquiry.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(251,191,36,0.45)' }}
                whileTap={{ scale: 0.96 }}
                className="relative px-9 py-4 rounded-full font-bold text-sm tracking-[0.15em] uppercase inline-flex items-center gap-3 overflow-hidden"
                style={{ background: 'linear-gradient(125deg, #fbbf24, #f59e0b)', color: '#03030a', fontFamily: "'DM Sans', sans-serif", boxShadow: '0 0 40px rgba(251,191,36,0.35)' }}
              >
                <Shimmer />
                Talk With Us
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
          animate={{ y: [0, 12, 0], opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 2.4, repeat: Infinity }}
        >
          <span className="text-xs tracking-[0.2em] uppercase" style={{ color: 'rgba(255,255,255,0.22)', fontFamily: "'DM Sans', sans-serif" }}>Scroll</span>
          <div className="w-px h-12" style={{ background: 'linear-gradient(to bottom, rgba(251,191,36,0.8), transparent)' }} />
        </motion.div>
      </section>

      {/* ── APPROACH SECTION ── */}
      <section className="py-28 relative overflow-hidden" style={{ background: '#0d0d14' }}>
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-80 h-80 pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(251,191,36,0.06) 0%, transparent 65%)', filter: 'blur(40px)' }} />

        <div className="max-w-7xl mx-auto px-6 lg:px-14 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -55, scale: 0.92 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="relative rounded-3xl overflow-hidden" style={{ height: 440 }}>
                <img
                  src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?crop=entropy&cs=srgb&fm=jpg&q=85"
                  alt="Accounting team"
                  className="w-full h-full object-cover"
                  style={{ filter: 'brightness(0.2) saturate(0.3)' }}
                />
                {/* Space grid overlay */}
                <div className="absolute inset-0" style={{
                  backgroundImage: 'linear-gradient(rgba(251,191,36,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(251,191,36,0.04) 1px, transparent 1px)',
                  backgroundSize: '44px 44px',
                }} />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(13,13,20,1) 0%, rgba(13,13,20,0.3) 50%, transparent 100%)' }} />

                {/* Floating badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
                  animate={{ y: [0, -8, 0] }}
                  className="absolute bottom-8 left-8 px-4 py-2.5 rounded-xl"
                  style={{ background: 'rgba(3,3,10,0.85)', border: '1px solid rgba(251,191,36,0.3)', backdropFilter: 'blur(16px)', color: '#fbbf24', fontFamily: "'DM Sans', sans-serif", fontSize: '0.8rem', fontWeight: 700 }}
                >
                  ✓ 10+ Years of Excellence
                </motion.div>
              </div>
            </motion.div>

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: 55 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9 }}
                className="h-px mb-5 origin-left"
                style={{ width: 80, background: 'linear-gradient(to right, #fbbf24, transparent)' }}
              />
              <span className="text-amber-400 text-xs font-bold tracking-[0.22em] uppercase mb-4 block">Our Approach</span>
              <h2 className="font-black text-4xl md:text-5xl text-white mb-6 leading-tight" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                ACCOUNTING THAT FEELS<br />
                <GlitchText text="STRUCTURED" style={{ color: '#fbbf24', textShadow: '0 0 28px rgba(251,191,36,0.5)' }} />{' '}
                <span style={{ color: '#f8f8ff' }}>NOT STRESSFUL</span>
              </h2>
              <p className="text-base leading-8 mb-5" style={{ color: 'rgba(255,255,255,0.45)', fontFamily: "'DM Sans', sans-serif" }}>
                The business was built around one practical idea: owners should be able to understand their finances without being buried under technical jargon or delayed replies.
              </p>
              <p className="text-base leading-8 mb-10" style={{ color: 'rgba(255,255,255,0.45)', fontFamily: "'DM Sans', sans-serif" }}>
                That means cleaner reporting, dependable deadlines and a service style that respects how fast small businesses need decisions.
              </p>
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(251,191,36,0.4)', x: 4 }}
                  whileTap={{ scale: 0.96 }}
                  className="relative px-9 py-4 rounded-full font-bold text-sm tracking-[0.15em] uppercase inline-flex items-center gap-3 overflow-hidden"
                  style={{ background: 'linear-gradient(125deg, #fbbf24, #f59e0b)', color: '#03030a', fontFamily: "'DM Sans', sans-serif" }}
                >
                  <Shimmer />
                  Talk With Us
                  <motion.span animate={{ x: [0, 6, 0] }} transition={{ duration: 1.3, repeat: Infinity }}>
                    <ArrowRight className="w-5 h-5" />
                  </motion.span>
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <StatsSection />

      {/* ── VALUES ── */}
      <section className="py-28 relative overflow-hidden" style={{ background: '#03030a' }}>
        <GalaxyCanvas />
        <DustField count={30} />
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(251,191,36,0.04) 0%, transparent 70%)' }} />

        <div className="max-w-7xl mx-auto px-6 lg:px-14 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              className="h-px mx-auto mb-6 origin-center"
              style={{ width: 80, background: 'linear-gradient(to right, transparent, #fbbf24, transparent)' }}
            />
            <span className="text-amber-400 text-xs font-bold tracking-[0.22em] uppercase mb-4 block">Core Values</span>
            <h2 className="font-black text-4xl md:text-5xl text-white" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
              THE SERVICE STANDARD<br />
              <span style={{ color: '#fbbf24', textShadow: '0 0 28px rgba(251,191,36,0.45)' }}>BEHIND THE WORK</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 55, scale: 0.88 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.09, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -12, borderColor: v.accent, boxShadow: `0 24px 70px ${v.accent}22` }}
                className="p-7 rounded-2xl relative overflow-hidden cursor-default"
                style={{ background: 'rgba(255,255,255,0.026)', border: '1px solid rgba(255,255,255,0.065)', backdropFilter: 'blur(10px)', transition: 'border-color 0.3s, box-shadow 0.3s' }}
              >
                <motion.div
                  className="absolute top-0 left-0 h-px"
                  style={{ background: `linear-gradient(to right, ${v.accent}, transparent)` }}
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.09, duration: 0.9 }}
                />
                <motion.div
                  className="inline-flex rounded-xl p-4 mb-5"
                  style={{ background: `${v.accent}12`, border: `1px solid ${v.accent}22` }}
                  whileHover={{ rotate: 12, scale: 1.2 }}
                  transition={{ type: 'spring', stiffness: 280 }}
                >
                  <v.icon className="h-7 w-7" style={{ color: v.accent }} />
                </motion.div>
                <h3 className="font-bold text-xl text-white mb-3" style={{ fontFamily: "'DM Sans', sans-serif" }}>{v.title}</h3>
                <p className="text-sm leading-7" style={{ color: 'rgba(255,255,255,0.4)', fontFamily: "'DM Sans', sans-serif" }}>{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOTTOM CARDS ── */}
      <section className="py-28 relative overflow-hidden" style={{ background: '#0d0d14' }}>
        <DustField count={20} />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          style={{ width: 800, height: 400, background: 'radial-gradient(ellipse, rgba(251,191,36,0.04) 0%, transparent 65%)', filter: 'blur(50px)' }} />

        <div className="max-w-7xl mx-auto px-6 lg:px-14 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-amber-400 text-xs font-bold tracking-[0.22em] uppercase mb-4 block">Why It Works</span>
            <h2 className="font-black text-4xl md:text-5xl text-white" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
              WHAT SETS US <span style={{ color: '#fbbf24', textShadow: '0 0 28px rgba(251,191,36,0.45)' }}>APART</span>
            </h2>
          </motion.div>

          <div className="grid gap-5 lg:grid-cols-3">
            {[
              { icon: Users, title: 'Personal support', desc: 'You are not pushed into a faceless support queue for every question.', accent: '#10b981', delay: 0 },
              { icon: BriefcaseBusiness, title: 'Business-minded advice', desc: 'The work is shaped around decisions that help you operate and grow better.', accent: '#fbbf24', delay: 0.1 },
              { icon: Target, title: 'Focused delivery', desc: 'Fast communication and practical execution stay at the center of the client experience.', accent: '#3b82f6', delay: 0.2 },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 55, scale: 0.88 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: card.delay, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -12, borderColor: card.accent, boxShadow: `0 24px 70px ${card.accent}22` }}
                className="p-8 rounded-2xl relative overflow-hidden cursor-default"
                style={{ background: 'rgba(255,255,255,0.026)', border: '1px solid rgba(255,255,255,0.065)', backdropFilter: 'blur(10px)', transition: 'border-color 0.3s, box-shadow 0.3s' }}
              >
                <motion.div
                  className="absolute top-0 left-0 h-px"
                  style={{ background: `linear-gradient(to right, ${card.accent}, transparent)` }}
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + card.delay, duration: 0.9 }}
                />
                <motion.div
                  className="inline-flex rounded-xl p-4 mb-5"
                  style={{ background: `${card.accent}12`, border: `1px solid ${card.accent}22` }}
                  whileHover={{ rotate: 10, scale: 1.2 }}
                  transition={{ type: 'spring', stiffness: 280 }}
                >
                  <card.icon className="h-7 w-7" style={{ color: card.accent }} />
                </motion.div>
                <h3 className="font-bold text-xl text-white mb-3" style={{ fontFamily: "'DM Sans', sans-serif" }}>{card.title}</h3>
                <p className="text-sm leading-7" style={{ color: 'rgba(255,255,255,0.4)', fontFamily: "'DM Sans', sans-serif" }}>{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA STRIP ── */}
      <section className="py-28 relative overflow-hidden" style={{ background: '#03030a' }}>
        <GalaxyCanvas />
        <DustField count={35} />
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at center, rgba(251,191,36,0.07) 0%, transparent 65%)' }}
          animate={{ scale: [1, 1.1, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 6, repeat: Infinity }}
        />
        <div className="absolute inset-10 rounded-3xl pointer-events-none" style={{ border: '1px dashed rgba(251,191,36,0.1)' }} />

        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="font-black mb-6 leading-none" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2.4rem, 6vw, 4.8rem)', color: '#f8f8ff' }}>
              READY TO GROW WITH<br />
              <span style={{ color: '#fbbf24', textShadow: '0 0 40px rgba(251,191,36,0.5)' }}>CALMER FINANCES?</span>
            </div>
            <p className="text-lg mb-10" style={{ color: 'rgba(255,255,255,0.38)', fontFamily: "'DM Sans', sans-serif" }}>
              Join 500+ UK businesses who trust 123 Tax Accountant
            </p>
            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.06, boxShadow: '0 0 55px rgba(251,191,36,0.5)' }}
                whileTap={{ scale: 0.96 }}
                className="relative px-12 py-5 rounded-full font-bold text-sm tracking-[0.16em] uppercase inline-flex items-center gap-3 overflow-hidden"
                style={{ background: 'linear-gradient(125deg, #fbbf24, #f59e0b)', color: '#03030a', fontFamily: "'DM Sans', sans-serif", boxShadow: '0 0 45px rgba(251,191,36,0.4)' }}
              >
                <Shimmer />
                Book Free Consultation
                <motion.span animate={{ x: [0, 7, 0] }} transition={{ duration: 1.3, repeat: Infinity }}>
                  <ArrowRight className="w-5 h-5" />
                </motion.span>
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}