import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Search, User, Sparkles } from 'lucide-react';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const placeholderPosts = [
  { id: '1', slug: 'tax-planning-strategies-2024', title: 'Essential Tax Planning Strategies for UK Businesses', excerpt: 'Discover practical tax planning ideas that help reduce liability while staying compliant.', image_url: 'https://images.unsplash.com/photo-1554224154-26032ffc0d07?crop=entropy&cs=srgb&fm=jpg&q=85', author: 'Hope Accountancy', created_at: '2024-01-15T10:00:00Z', accent: '#fbbf24' },
  { id: '2', slug: 'vat-guide-small-businesses', title: 'A Cleaner VAT Guide for Small Business Owners', excerpt: 'Understand VAT registration, quarterly returns and the compliance points that matter most.', image_url: 'https://images.unsplash.com/photo-1556740749-887f6717d7e4?crop=entropy&cs=srgb&fm=jpg&q=85', author: 'Hope Accountancy', created_at: '2024-01-10T10:00:00Z', accent: '#10b981' },
  { id: '3', slug: 'payroll-essentials', title: 'Payroll Essentials Every Employer Should Review', excerpt: 'From RTI submissions to payslips, this covers the payroll basics owners often overlook.', image_url: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?crop=entropy&cs=srgb&fm=jpg&q=85', author: 'Hope Accountancy', created_at: '2024-01-05T10:00:00Z', accent: '#3b82f6' },
];

const ACCENTS = ['#fbbf24', '#10b981', '#3b82f6', '#a855f7', '#ef4444', '#06b6d4'];

/* ── Galaxy Canvas ── */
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
    const stars = Array.from({ length: 200 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.4 + 0.2, gold: Math.random() > 0.82, speed: Math.random() * 0.0004 + 0.0001, phase: Math.random() * Math.PI * 2 }));
    const draw = () => {
      t += 0.005;
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      [{ cx: 0.2, cy: 0.4, rx: 0.35, ry: 0.25, color: 'rgba(251,191,36,0.045)', rot: 0.3 }, { cx: 0.75, cy: 0.6, rx: 0.3, ry: 0.2, color: 'rgba(99,102,241,0.035)', rot: -0.2 }].forEach(b => {
        ctx.save(); ctx.translate(b.cx * W, b.cy * H); ctx.rotate(b.rot + t * 0.015);
        const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, b.rx * W);
        grad.addColorStop(0, b.color); grad.addColorStop(1, 'transparent');
        ctx.scale(1, b.ry / b.rx); ctx.beginPath(); ctx.arc(0, 0, b.rx * W, 0, Math.PI * 2);
        ctx.fillStyle = grad; ctx.fill(); ctx.restore();
      });
      stars.forEach(s => {
        const pulse = 0.55 + 0.45 * Math.sin(t * s.speed * 160 + s.phase);
        ctx.beginPath(); ctx.arc(s.x * W, s.y * H, s.r * pulse, 0, Math.PI * 2);
        ctx.fillStyle = s.gold ? `rgba(251,191,36,${0.5 * pulse})` : `rgba(255,255,255,${0.3 * pulse})`; ctx.fill();
      });
      if (Math.sin(t * 0.7) > 0.97) {
        const sx = (Math.sin(t * 3.1) * 0.5 + 0.5) * W, sy = (Math.cos(t * 2.3) * 0.3 + 0.15) * H, len = 80 + Math.abs(Math.sin(t * 5)) * 60;
        const tg = ctx.createLinearGradient(sx, sy, sx + len, sy + len * 0.4);
        tg.addColorStop(0, 'rgba(251,191,36,0.85)'); tg.addColorStop(1, 'transparent');
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + len, sy + len * 0.4);
        ctx.strokeStyle = tg; ctx.lineWidth = 1.5; ctx.stroke();
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
};

/* ── Dust Field ── */
const DustField = ({ count = 40 }) => {
  const particles = useRef(Array.from({ length: count }, (_, i) => ({ id: i, x: Math.random() * 100, y: Math.random() * 100, size: Math.random() * 2 + 0.5, delay: Math.random() * 10, dur: Math.random() * 12 + 10, gold: Math.random() > 0.6, drift: (Math.random() - 0.5) * 28 }))).current;
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map(p => (
        <motion.div key={p.id} className="absolute rounded-full" style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size, background: p.gold ? '#fbbf24' : 'rgba(255,255,255,0.7)', boxShadow: p.gold ? '0 0 4px rgba(251,191,36,0.7)' : 'none' }} animate={{ y: [0, -65, 0], x: [0, p.drift, 0], opacity: [0, p.gold ? 0.85 : 0.38, 0], scale: [0.5, 1.7, 0.5] }} transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }} />
      ))}
    </div>
  );
};

/* ── Orbit Rings ── */
const OrbitRings = () => (
  <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
    {[400, 600, 820].map((size, i) => (
      <motion.div key={size} className="absolute rounded-full" style={{ width: size, height: size, border: `1px solid rgba(251,191,36,${0.07 - i * 0.015})` }} animate={{ rotate: i % 2 === 0 ? 360 : -360 }} transition={{ duration: 30 + i * 18, repeat: Infinity, ease: 'linear' }}>
        <motion.div className="absolute rounded-full" style={{ width: i === 0 ? 8 : 5, height: i === 0 ? 8 : 5, background: i === 0 ? '#fbbf24' : 'rgba(251,191,36,0.5)', top: 0, left: '50%', transform: 'translate(-50%, -50%)', boxShadow: i === 0 ? '0 0 10px rgba(251,191,36,0.9)' : 'none' }} animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 2 + i, repeat: Infinity }} />
      </motion.div>
    ))}
  </div>
);

/* ── Shimmer ── */
const Shimmer = () => (
  <motion.span className="absolute inset-0 rounded-full pointer-events-none" style={{ background: 'linear-gradient(110deg, transparent 30%, rgba(255,255,255,0.5) 50%, transparent 70%)' }} animate={{ x: ['-120%', '220%'] }} transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 1.5 }} />
);

/* ── Skeleton Card ── */
const SkeletonCard = () => (
  <div className="rounded-2xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.026)', border: '1px solid rgba(255,255,255,0.065)' }}>
    <motion.div className="h-52 w-full" animate={{ opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 1.5, repeat: Infinity }} style={{ background: 'rgba(255,255,255,0.07)' }} />
    <div className="p-6 space-y-4">
      {[1, 0.75, 0.5].map((w, i) => (<motion.div key={i} className="h-4 rounded-lg" style={{ width: `${w * 100}%`, background: 'rgba(255,255,255,0.07)' }} animate={{ opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.15 }} />))}
    </div>
  </div>
);

/* ══════════════════════════════════════════════════════
   MAIN BLOG PAGE
══════════════════════════════════════════════════════ */
export default function BlogPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;500;600;700;800&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }, []);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await axios.get(`${API}/blog/posts?published_only=true`);
        setPosts(response.data);
      } catch { /* fallback to placeholders */ }
      finally { setLoading(false); }
    };
    fetchPosts();
  }, []);

  const formatDate = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const sourcePosts = posts.length > 0 ? posts : placeholderPosts;
  const filteredPosts = sourcePosts.filter(p => p.title.toLowerCase().includes(searchTerm.toLowerCase()) || p.excerpt.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <main data-testid="blog-page" style={{ background: '#03030a' }}>

      {/* ══ HERO ══ */}
      <section className="relative min-h-screen flex items-center overflow-hidden" style={{ background: '#03030a' }}>
        <GalaxyCanvas />
        <OrbitRings />
        <DustField count={55} />
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 75% 75% at 50% 50%, transparent 30%, rgba(3,3,10,0.75) 100%)' }} />
        <div className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none" style={{ background: 'linear-gradient(to top, #03030a, transparent)' }} />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-14 py-36">
          <motion.div initial={{ opacity: 0, y: -20, scale: 0.8 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.7, type: 'spring', stiffness: 110 }} className="inline-flex items-center gap-2 mb-10 px-5 py-2.5 rounded-full" style={{ background: 'rgba(251,191,36,0.07)', border: '1px solid rgba(251,191,36,0.28)', backdropFilter: 'blur(12px)' }}>
            <motion.span animate={{ rotate: 360 }} transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}><Sparkles className="w-4 h-4 text-amber-400" /></motion.span>
            <span className="text-amber-400 text-xs font-bold tracking-[0.2em] uppercase">Blog & Insights</span>
          </motion.div>

          <div style={{ fontFamily: "'Bebas Neue', Impact, sans-serif", fontSize: 'clamp(2.8rem, 6.5vw, 5.2rem)', lineHeight: 1.02 }} className="mb-8 max-w-4xl">
            {['INSIGHTS TO HELP', 'YOUR BUSINESS', 'GROW SMARTER'].map((line, li) => (
              <div key={li} style={{ overflow: 'hidden' }}>
                <motion.div initial={{ y: '115%' }} animate={{ y: '0%' }} transition={{ duration: 0.9, delay: 0.1 + li * 0.14, ease: [0.16, 1, 0.3, 1] }} style={li === 2 ? { background: 'linear-gradient(125deg, #fbbf24 0%, #fde68a 45%, #f59e0b 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', filter: 'drop-shadow(0 0 24px rgba(251,191,36,0.55))' } : { color: '#f8f8ff' }}>
                  {line}
                </motion.div>
              </div>
            ))}
          </div>

          <motion.p initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.75, duration: 0.7 }} className="text-lg leading-relaxed max-w-2xl" style={{ color: 'rgba(255,255,255,0.45)', fontFamily: "'DM Sans', sans-serif" }}>
            Cleaner cards, improved contrast and a more polished content browsing experience for UK business owners.
          </motion.p>
        </div>

        <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none" animate={{ y: [0, 12, 0], opacity: [0.3, 0.8, 0.3] }} transition={{ duration: 2.4, repeat: Infinity }}>
          <span className="text-xs tracking-[0.2em] uppercase" style={{ color: 'rgba(255,255,255,0.22)', fontFamily: "'DM Sans', sans-serif" }}>Scroll</span>
          <div className="w-px h-12" style={{ background: 'linear-gradient(to bottom, rgba(251,191,36,0.8), transparent)' }} />
        </motion.div>
      </section>

      {/* ══ POSTS ══ */}
      <section className="py-28 relative overflow-hidden" style={{ background: '#0d0d14' }}>
        <DustField count={25} />
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 20%, rgba(251,191,36,0.03) 0%, transparent 70%)' }} />

        <div className="max-w-7xl mx-auto px-6 lg:px-14 relative z-10">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.9 }} className="h-px mx-auto mb-6 origin-center" style={{ width: 80, background: 'linear-gradient(to right, transparent, #fbbf24, transparent)' }} />
            <span className="text-amber-400 text-xs font-bold tracking-[0.22em] uppercase mb-4 block">Latest Articles</span>
            <h2 className="font-black text-4xl md:text-5xl text-white" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
              READ OUR <span style={{ color: '#fbbf24', textShadow: '0 0 28px rgba(251,191,36,0.45)' }}>INSIGHTS</span>
            </h2>
          </motion.div>

          {/* Search */}
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mx-auto mb-14 max-w-xl">
            <motion.div animate={searchFocused ? { boxShadow: '0 0 0 2px rgba(251,191,36,0.4), 0 0 30px rgba(251,191,36,0.15)' } : { boxShadow: 'none' }} className="relative rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${searchFocused ? 'rgba(251,191,36,0.4)' : 'rgba(255,255,255,0.1)'}`, transition: 'border-color 0.3s' }}>
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5" style={{ color: searchFocused ? '#fbbf24' : 'rgba(255,255,255,0.3)' }} />
              <input
                type="text"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                placeholder="Search articles..."
                data-testid="blog-search-input"
                className="w-full py-4 pl-14 pr-5 bg-transparent outline-none text-sm"
                style={{ color: '#fff', fontFamily: "'DM Sans', sans-serif" }}
              />
              {searchTerm && (
                <motion.button initial={{ scale: 0 }} animate={{ scale: 1 }} onClick={() => setSearchTerm('')} className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: 'rgba(251,191,36,0.2)', color: '#fbbf24' }}>✕</motion.button>
              )}
            </motion.div>
          </motion.div>

          {/* Cards */}
          {loading ? (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{[1, 2, 3].map(i => <SkeletonCard key={i} />)}</div>
          ) : filteredPosts.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-16 text-center rounded-2xl" style={{ border: '1px dashed rgba(251,191,36,0.2)', background: 'rgba(251,191,36,0.03)' }}>
              <div className="text-4xl mb-4">🔭</div>
              <p className="text-sm" style={{ color: 'rgba(255,255,255,0.38)', fontFamily: "'DM Sans', sans-serif" }}>No articles found matching your search.</p>
            </motion.div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {filteredPosts.map((post, i) => {
                const accent = post.accent || ACCENTS[i % ACCENTS.length];
                return (
                  <motion.article
                    key={post.id}
                    initial={{ opacity: 0, y: 55, scale: 0.88 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.09, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ y: -12, borderColor: accent, boxShadow: `0 24px 70px ${accent}22` }}
                    data-testid={`blog-card-${i}`}
                    className="group rounded-2xl overflow-hidden cursor-default relative"
                    style={{ background: 'rgba(255,255,255,0.026)', border: '1px solid rgba(255,255,255,0.065)', backdropFilter: 'blur(10px)', transition: 'border-color 0.3s, box-shadow 0.3s' }}
                  >
                    {/* Top glow line */}
                    <motion.div className="absolute top-0 left-0 h-px z-10" style={{ background: `linear-gradient(to right, ${accent}, transparent)` }} initial={{ width: 0 }} whileInView={{ width: '100%' }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.09, duration: 0.9 }} />

                    {/* Image */}
                    <div className="overflow-hidden h-52 relative">
                      <motion.img src={post.image_url} alt={post.title} className="h-full w-full object-cover" style={{ filter: 'brightness(0.5) saturate(0.5)' }} whileHover={{ scale: 1.08 }} transition={{ duration: 0.6 }} />
                      <div className="absolute inset-0" style={{ background: `linear-gradient(to top, rgba(13,13,20,0.9) 0%, transparent 60%)` }} />
                      <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${accent}12 0%, transparent 50%)` }} />
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <div className="flex flex-wrap gap-4 mb-4">
                        <span className="flex items-center gap-1.5 text-xs" style={{ color: 'rgba(255,255,255,0.35)', fontFamily: "'DM Sans', sans-serif" }}>
                          <Calendar className="h-3.5 w-3.5" style={{ color: accent }} />{formatDate(post.created_at)}
                        </span>
                        <span className="flex items-center gap-1.5 text-xs" style={{ color: 'rgba(255,255,255,0.35)', fontFamily: "'DM Sans', sans-serif" }}>
                          <User className="h-3.5 w-3.5" style={{ color: accent }} />{post.author}
                        </span>
                      </div>
                      <h2 className="font-bold text-lg text-white mb-3 leading-snug line-clamp-2" style={{ fontFamily: "'DM Sans', sans-serif" }}>{post.title}</h2>
                      <p className="text-sm leading-7 line-clamp-3 mb-6" style={{ color: 'rgba(255,255,255,0.4)', fontFamily: "'DM Sans', sans-serif" }}>{post.excerpt}</p>
                      <Link to={`/blog/${post.slug}`}>
                        <motion.span className="inline-flex items-center gap-2 text-sm font-semibold" style={{ color: accent }} whileHover={{ x: 7 }} transition={{ type: 'spring', stiffness: 380 }}>
                          Read More <ArrowRight className="h-4 w-4" />
                        </motion.span>
                      </Link>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ══ CTA ══ */}
      <section className="py-28 relative overflow-hidden" style={{ background: '#03030a' }}>
        <GalaxyCanvas />
        <DustField count={30} />
        <motion.div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at center, rgba(251,191,36,0.07) 0%, transparent 65%)' }} animate={{ scale: [1, 1.1, 1], opacity: [0.7, 1, 0.7] }} transition={{ duration: 6, repeat: Infinity }} />
        <div className="absolute inset-10 rounded-3xl pointer-events-none" style={{ border: '1px dashed rgba(251,191,36,0.1)' }} />

        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
            <motion.div className="mx-auto mb-10 rounded-full flex items-center justify-center" style={{ width: 72, height: 72, background: 'rgba(251,191,36,0.07)', border: '1px solid rgba(251,191,36,0.22)' }} animate={{ rotate: 360, boxShadow: ['0 0 0px rgba(251,191,36,0.2)', '0 0 50px rgba(251,191,36,0.65)', '0 0 0px rgba(251,191,36,0.2)'] }} transition={{ rotate: { duration: 9, repeat: Infinity, ease: 'linear' }, boxShadow: { duration: 2.5, repeat: Infinity } }}>
              <Sparkles className="w-7 h-7 text-amber-400" />
            </motion.div>

            <div className="mb-6 leading-none" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2.4rem, 6vw, 4.8rem)' }}>
              {['READY TO TAKE', 'CONTROL OF YOUR', 'FINANCES?'].map((line, li) => (
                <div key={li} style={{ overflow: 'hidden' }}>
                  <motion.div initial={{ y: '115%' }} whileInView={{ y: '0%' }} viewport={{ once: true }} transition={{ duration: 0.88, delay: li * 0.13, ease: [0.16, 1, 0.3, 1] }} style={li === 2 ? { color: '#fbbf24', textShadow: '0 0 40px rgba(251,191,36,0.5)' } : { color: '#f8f8ff' }}>{line}</motion.div>
                </div>
              ))}
            </div>

            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.55 }} className="text-lg mb-12" style={{ color: 'rgba(255,255,255,0.38)', fontFamily: "'DM Sans', sans-serif" }}>
              Book a free consultation with our team today
            </motion.p>

            <Link to="/contact">
              <motion.button whileHover={{ scale: 1.06, boxShadow: '0 0 55px rgba(251,191,36,0.5)' }} whileTap={{ scale: 0.96 }} className="relative px-12 py-5 rounded-full font-bold text-sm tracking-[0.16em] uppercase inline-flex items-center gap-3 overflow-hidden" style={{ background: 'linear-gradient(125deg, #fbbf24, #f59e0b)', color: '#03030a', fontFamily: "'DM Sans', sans-serif", boxShadow: '0 0 45px rgba(251,191,36,0.4)' }}>
                <Shimmer />
                Book Free Consultation
                <motion.span animate={{ x: [0, 7, 0] }} transition={{ duration: 1.3, repeat: Infinity }}><ArrowRight className="w-5 h-5" /></motion.span>
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}