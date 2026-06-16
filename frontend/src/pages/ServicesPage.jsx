import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, BookOpenCheck, Building2, Calculator, CheckCircle2, Receipt, WalletCards, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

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
        ctx.fillStyle = s.gold ? `rgba(251,191,36,${0.5 * pulse})` : `rgba(255,255,255,${0.3 * pulse})`;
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
const DustField = ({ count = 40 }) => {
  const particles = useRef(
    Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100, y: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      delay: Math.random() * 10, dur: Math.random() * 12 + 10,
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
    {[400, 600, 820].map((size, i) => (
      <motion.div
        key={size}
        className="absolute rounded-full"
        style={{ width: size, height: size, border: `1px solid rgba(251,191,36,${0.07 - i * 0.015})` }}
        animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
        transition={{ duration: 30 + i * 18, repeat: Infinity, ease: 'linear' }}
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
   SERVICES DATA
══════════════════════════════════════════════════════ */
const services = [
  {
    icon: BookOpenCheck,
    title: 'Bookkeeping',
    desc: 'Monthly records, reconciliations and reporting that keep your numbers dependable.',
    features: ['Monthly reconciliation', 'Cloud bookkeeping', 'Expense categorisation', 'Management snapshots'],
    accent: '#10b981',
  },
  {
    icon: Calculator,
    title: 'Tax Returns',
    desc: 'Personal and business tax work handled with clear timelines and fewer surprises.',
    features: ['Self-assessment filing', 'Corporation tax support', 'Deadline reminders', 'HMRC response help'],
    accent: '#3b82f6',
  },
  {
    icon: WalletCards,
    title: 'Payroll Services',
    desc: 'A smoother payroll setup for employers who want reliable processing each month.',
    features: ['Payroll processing', 'Payslip generation', 'RTI submissions', 'Pension support'],
    accent: '#a855f7',
  },
  {
    icon: Receipt,
    title: 'VAT Returns',
    desc: 'Quarterly VAT preparation with a simpler compliance workflow and review process.',
    features: ['MTD compliance', 'Quarterly submissions', 'VAT scheme guidance', 'Registration support'],
    accent: '#fbbf24',
  },
  {
    icon: BarChart3,
    title: 'Tax Planning',
    desc: 'Practical tax strategy that supports better decisions before deadlines hit.',
    features: ['Efficiency review', 'Owner extraction planning', 'Capital gains guidance', 'Forward planning'],
    accent: '#ef4444',
  },
  {
    icon: Building2,
    title: 'Company Accounts',
    desc: 'Year-end accounts and statutory filings prepared with clean presentation and control.',
    features: ['Year-end accounts', 'Companies House filing', 'Director guidance', 'Financial statements'],
    accent: '#06b6d4',
  },
];

/* ══════════════════════════════════════════════════════
   MAIN PAGE
══════════════════════════════════════════════════════ */
export default function ServicesPage() {
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;500;600;700;800&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }, []);

  return (
    <main data-testid="services-page" style={{ background: '#03030a' }}>

      {/* ══ HERO ══ */}
      <section className="relative min-h-screen flex items-center overflow-hidden" style={{ background: '#03030a' }}>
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
            <span className="text-amber-400 text-xs font-bold tracking-[0.2em] uppercase">Our Services</span>
          </motion.div>

          <div style={{ fontFamily: "'Bebas Neue', Impact, sans-serif", fontSize: 'clamp(2.8rem, 6.5vw, 5.2rem)', lineHeight: 1.02 }} className="mb-8 max-w-4xl">
            {['EVERY SERVICE', 'TAILORED FOR', 'YOUR BUSINESS'].map((line, li) => (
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
            Better hierarchy, better contrast and clearer cards make the services easier to scan and trust.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}>
            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(251,191,36,0.45)' }}
                whileTap={{ scale: 0.96 }}
                className="relative px-9 py-4 rounded-full font-bold text-sm tracking-[0.15em] uppercase inline-flex items-center gap-3 overflow-hidden"
                style={{ background: 'linear-gradient(125deg, #fbbf24, #f59e0b)', color: '#03030a', fontFamily: "'DM Sans', sans-serif", boxShadow: '0 0 40px rgba(251,191,36,0.35)' }}
              >
                <Shimmer />
                Get a Free Quote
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

      {/* ══ SERVICE CARDS ══ */}
      <section className="py-28 relative overflow-hidden" style={{ background: '#0d0d14' }}>
        <DustField count={30} />
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(251,191,36,0.03) 0%, transparent 70%)' }} />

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
            <span className="text-amber-400 text-xs font-bold tracking-[0.22em] uppercase mb-4 block">What We Offer</span>
            <h2 className="font-black text-4xl md:text-5xl text-white" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
              PREMIUM ACCOUNTING{' '}
              <span style={{ color: '#fbbf24', textShadow: '0 0 28px rgba(251,191,36,0.45)' }}>SOLUTIONS</span>
            </h2>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 55, scale: 0.88 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.09, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -12, borderColor: service.accent, boxShadow: `0 24px 70px ${service.accent}22` }}
                className="p-8 rounded-2xl relative overflow-hidden cursor-default"
                style={{
                  background: 'rgba(255,255,255,0.026)',
                  border: '1px solid rgba(255,255,255,0.065)',
                  backdropFilter: 'blur(10px)',
                  transition: 'border-color 0.3s, box-shadow 0.3s',
                }}
              >
                {/* Top glow line */}
                <motion.div
                  className="absolute top-0 left-0 h-px"
                  style={{ background: `linear-gradient(to right, ${service.accent}, transparent)` }}
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.09, duration: 0.9 }}
                />

                {/* Icon */}
                <motion.div
                  className="inline-flex rounded-xl p-4 mb-6"
                  style={{ background: `${service.accent}12`, border: `1px solid ${service.accent}22` }}
                  whileHover={{ rotate: 12, scale: 1.2 }}
                  transition={{ type: 'spring', stiffness: 280 }}
                >
                  <service.icon className="h-7 w-7" style={{ color: service.accent }} />
                </motion.div>

                <h2 className="font-bold text-xl text-white mb-3" style={{ fontFamily: "'DM Sans', sans-serif" }}>{service.title}</h2>
                <p className="text-sm leading-7 mb-6" style={{ color: 'rgba(255,255,255,0.4)', fontFamily: "'DM Sans', sans-serif" }}>{service.desc}</p>

                {/* Features */}
                <ul className="space-y-3">
                  {service.features.map((feature, fi) => (
                    <motion.li
                      key={feature}
                      initial={{ opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 + fi * 0.07 }}
                      className="flex items-center gap-3"
                    >
                      <motion.div whileHover={{ scale: 1.3, rotate: 10 }}>
                        <CheckCircle2 className="h-4 w-4 flex-shrink-0" style={{ color: service.accent }} />
                      </motion.div>
                      <span className="text-sm" style={{ color: 'rgba(255,255,255,0.6)', fontFamily: "'DM Sans', sans-serif" }}>{feature}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* Learn more link */}
                <motion.div className="mt-7">
                  <Link to="/contact">
                    <motion.span
                      className="inline-flex items-center gap-2 text-sm font-semibold"
                      style={{ color: service.accent }}
                      whileHover={{ x: 7 }}
                      transition={{ type: 'spring', stiffness: 380 }}
                    >
                      Get Started <ArrowRight className="w-4 h-4" />
                    </motion.span>
                  </Link>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA SECTION ══ */}
      <section className="py-32 relative overflow-hidden" style={{ background: '#03030a' }}>
        <GalaxyCanvas />
        <DustField count={35} />

        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at center, rgba(251,191,36,0.07) 0%, transparent 65%)' }}
          animate={{ scale: [1, 1.1, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 6, repeat: Infinity }}
        />
        <div className="absolute inset-10 rounded-3xl pointer-events-none" style={{ border: '1px dashed rgba(251,191,36,0.1)' }} />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 44 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Spinning icon */}
            <motion.div
              className="mx-auto mb-10 rounded-full flex items-center justify-center"
              style={{ width: 72, height: 72, background: 'rgba(251,191,36,0.07)', border: '1px solid rgba(251,191,36,0.22)' }}
              animate={{
                rotate: 360,
                boxShadow: ['0 0 0px rgba(251,191,36,0.2)', '0 0 50px rgba(251,191,36,0.65)', '0 0 0px rgba(251,191,36,0.2)'],
              }}
              transition={{
                rotate: { duration: 9, repeat: Infinity, ease: 'linear' },
                boxShadow: { duration: 2.5, repeat: Infinity },
              }}
            >
              <Sparkles className="w-7 h-7 text-amber-400" />
            </motion.div>

            <div className="mb-6 leading-none" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2.4rem, 6vw, 4.8rem)', color: '#f8f8ff' }}>
              {['NEED A PACKAGE SHAPED', 'AROUND YOUR', 'BUSINESS?'].map((line, li) => (
                <div key={li} style={{ overflow: 'hidden' }}>
                  <motion.div
                    initial={{ y: '115%' }}
                    whileInView={{ y: '0%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.88, delay: li * 0.13, ease: [0.16, 1, 0.3, 1] }}
                    style={li === 2 ? { color: '#fbbf24', textShadow: '0 0 40px rgba(251,191,36,0.5)' } : { color: '#f8f8ff' }}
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
              The design is aligned with the home page. Get in touch and we'll shape a package for you.
            </motion.p>

            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.06, boxShadow: '0 0 55px rgba(251,191,36,0.5)' }}
                whileTap={{ scale: 0.96 }}
                className="relative px-12 py-5 rounded-full font-bold text-sm tracking-[0.16em] uppercase inline-flex items-center gap-3 overflow-hidden"
                style={{ background: 'linear-gradient(125deg, #fbbf24, #f59e0b)', color: '#03030a', fontFamily: "'DM Sans', sans-serif", boxShadow: '0 0 45px rgba(251,191,36,0.4)' }}
              >
                <Shimmer />
                Get a Free Quote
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