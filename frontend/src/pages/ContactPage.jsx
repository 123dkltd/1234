import { motion } from 'framer-motion';
import { Clock3, Mail, MapPin, Phone, Send, Sparkles } from 'lucide-react';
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

/* ══════════════════════════════════════════════════════
   DUST FIELD
══════════════════════════════════════════════════════ */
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

/* ══════════════════════════════════════════════════════
   ORBIT RINGS
══════════════════════════════════════════════════════ */
const OrbitRings = () => (
  <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
    {[400, 600, 820].map((size, i) => (
      <motion.div key={size} className="absolute rounded-full" style={{ width: size, height: size, border: `1px solid rgba(251,191,36,${0.07 - i * 0.015})` }} animate={{ rotate: i % 2 === 0 ? 360 : -360 }} transition={{ duration: 30 + i * 18, repeat: Infinity, ease: 'linear' }}>
        <motion.div className="absolute rounded-full" style={{ width: i === 0 ? 8 : 5, height: i === 0 ? 8 : 5, background: i === 0 ? '#fbbf24' : 'rgba(251,191,36,0.5)', top: 0, left: '50%', transform: 'translate(-50%, -50%)', boxShadow: i === 0 ? '0 0 10px rgba(251,191,36,0.9)' : 'none' }} animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 2 + i, repeat: Infinity }} />
      </motion.div>
    ))}
  </div>
);

/* ══════════════════════════════════════════════════════
   SHIMMER
══════════════════════════════════════════════════════ */
const Shimmer = () => (
  <motion.span className="absolute inset-0 rounded-full pointer-events-none" style={{ background: 'linear-gradient(110deg, transparent 30%, rgba(255,255,255,0.5) 50%, transparent 70%)' }} animate={{ x: ['-120%', '220%'] }} transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 1.5 }} />
);

/* ══════════════════════════════════════════════════════
   CONTACT INFO DATA
══════════════════════════════════════════════════════ */
const contactInfo = [
  { icon: Phone, label: 'Phone / WhatsApp', value: '07440 747050', href: 'tel:07440747050', accent: '#10b981' },
  { icon: Mail, label: 'Email', value: 'info@hopeaccountancy.co.uk', href: 'mailto:info@hopeaccountancy.co.uk', accent: '#3b82f6' },
  { icon: MapPin, label: 'Address', value: '946 Green Lane, Dagenham, RM8 1BU, UK', href: 'https://maps.google.com/?q=946+Green+Lane+Dagenham+RM8+1BU', accent: '#ef4444' },
  { icon: Clock3, label: 'Opening Hours', value: 'Mon-Fri: 08:00 AM - 07:00 PM', href: null, accent: '#a855f7' },
];

/* ══════════════════════════════════════════════════════
   DARK INPUT COMPONENT
══════════════════════════════════════════════════════ */
const DarkInput = ({ label, name, type = 'text', placeholder, required, testId, isTextarea = false }) => {
  const [focused, setFocused] = useState(false);
  const base = {
    background: 'rgba(255,255,255,0.04)',
    border: `1px solid ${focused ? 'rgba(251,191,36,0.5)' : 'rgba(255,255,255,0.1)'}`,
    borderRadius: 12,
    color: '#fff',
    fontFamily: "'DM Sans', sans-serif",
    fontSize: '0.875rem',
    outline: 'none',
    transition: 'border-color 0.3s, box-shadow 0.3s',
    boxShadow: focused ? '0 0 0 2px rgba(251,191,36,0.12), 0 0 20px rgba(251,191,36,0.08)' : 'none',
    width: '100%',
    padding: isTextarea ? '14px 16px' : '13px 16px',
  };
  return (
    <div>
      <label className="block text-xs font-bold tracking-[0.14em] uppercase mb-2" style={{ color: focused ? '#fbbf24' : 'rgba(255,255,255,0.45)', fontFamily: "'DM Sans', sans-serif", transition: 'color 0.3s' }}>
        {label}{required && <span style={{ color: '#fbbf24' }}> *</span>}
      </label>
      {isTextarea ? (
        <textarea name={name} required={required} rows={5} placeholder={placeholder} data-testid={testId} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} style={{ ...base, resize: 'none' }} />
      ) : (
        <input type={type} name={name} required={required} placeholder={placeholder} data-testid={testId} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} style={base} />
      )}
    </div>
  );
};

/* ══════════════════════════════════════════════════════
   MAIN CONTACT PAGE
══════════════════════════════════════════════════════ */
export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;500;600;700;800&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const phone = form.phone.value;
    const subject = form.subject.value;
    const message = form.message.value;
    const mailtoLink = `mailto:info@hopeaccountancy.co.uk?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nMessage:\n${message}`)}`;
    window.location.href = mailtoLink;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <main data-testid="contact-page" style={{ background: '#03030a' }}>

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
            <span className="text-amber-400 text-xs font-bold tracking-[0.2em] uppercase">Contact Us</span>
          </motion.div>

          <div style={{ fontFamily: "'Bebas Neue', Impact, sans-serif", fontSize: 'clamp(2.8rem, 6.5vw, 5.2rem)', lineHeight: 1.02 }} className="mb-8 max-w-4xl">
            {["LET'S TALK ABOUT", 'YOUR BUSINESS', 'FINANCES'].map((line, li) => (
              <div key={li} style={{ overflow: 'hidden' }}>
                <motion.div initial={{ y: '115%' }} animate={{ y: '0%' }} transition={{ duration: 0.9, delay: 0.1 + li * 0.14, ease: [0.16, 1, 0.3, 1] }} style={li === 2 ? { background: 'linear-gradient(125deg, #fbbf24 0%, #fde68a 45%, #f59e0b 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', filter: 'drop-shadow(0 0 24px rgba(251,191,36,0.55))' } : { color: '#f8f8ff' }}>
                  {line}
                </motion.div>
              </div>
            ))}
          </div>

          <motion.p initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.75, duration: 0.7 }} className="text-lg leading-relaxed max-w-2xl" style={{ color: 'rgba(255,255,255,0.45)', fontFamily: "'DM Sans', sans-serif" }}>
            The contact page matches the homepage visual style while keeping your existing enquiry flow intact.
          </motion.p>
        </div>

        <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none" animate={{ y: [0, 12, 0], opacity: [0.3, 0.8, 0.3] }} transition={{ duration: 2.4, repeat: Infinity }}>
          <span className="text-xs tracking-[0.2em] uppercase" style={{ color: 'rgba(255,255,255,0.22)', fontFamily: "'DM Sans', sans-serif" }}>Scroll</span>
          <div className="w-px h-12" style={{ background: 'linear-gradient(to bottom, rgba(251,191,36,0.8), transparent)' }} />
        </motion.div>
      </section>

      {/* ══ FORM + INFO ══ */}
      <section className="py-28 relative overflow-hidden" style={{ background: '#0d0d14' }}>
        <DustField count={25} />
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 20%, rgba(251,191,36,0.03) 0%, transparent 70%)' }} />

        <div className="max-w-7xl mx-auto px-6 lg:px-14 relative z-10">

          {/* Section header */}
          <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.9 }} className="h-px mx-auto mb-6 origin-center" style={{ width: 80, background: 'linear-gradient(to right, transparent, #fbbf24, transparent)' }} />
            <span className="text-amber-400 text-xs font-bold tracking-[0.22em] uppercase mb-4 block">Get In Touch</span>
            <h2 className="font-black text-4xl md:text-5xl text-white" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
              SEND US A <span style={{ color: '#fbbf24', textShadow: '0 0 28px rgba(251,191,36,0.45)' }}>MESSAGE</span>
            </h2>
          </motion.div>

          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">

            {/* ── FORM ── */}
            <motion.div
              initial={{ opacity: 0, x: -55, scale: 0.95 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="p-8 md:p-10 rounded-2xl relative overflow-hidden"
              style={{ background: 'rgba(255,255,255,0.026)', border: '1px solid rgba(255,255,255,0.065)', backdropFilter: 'blur(10px)' }}
            >
              {/* Top glow line */}
              <motion.div className="absolute top-0 left-0 h-px w-full" style={{ background: 'linear-gradient(to right, #fbbf24, #10b981, transparent)' }} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }} />

              <h2 className="font-black text-2xl text-white mb-2" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>Send Us A Message</h2>
              <p className="text-sm mb-8" style={{ color: 'rgba(255,255,255,0.38)', fontFamily: "'DM Sans', sans-serif" }}>Fill in the form below and we'll get back to you shortly.</p>

              <form onSubmit={handleSubmit} className="space-y-5" data-testid="contact-form">
                <div className="grid gap-5 md:grid-cols-2">
                  <DarkInput label="Your Name" name="name" placeholder="John Smith" required testId="contact-name-input" />
                  <DarkInput label="Email Address" name="email" type="email" placeholder="john@example.com" required testId="contact-email-input" />
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  <DarkInput label="Phone Number" name="phone" type="tel" placeholder="07XXX XXXXXX" testId="contact-phone-input" />
                  <DarkInput label="Subject" name="subject" placeholder="General enquiry" required testId="contact-subject-input" />
                </div>
                <DarkInput label="Your Message" name="message" placeholder="Tell us how we can help..." required testId="contact-message-input" isTextarea />

                <motion.button
                  type="submit"
                  data-testid="contact-submit-btn"
                  whileHover={{ scale: 1.02, boxShadow: '0 0 40px rgba(251,191,36,0.4)' }}
                  whileTap={{ scale: 0.97 }}
                  className="relative w-full py-4 rounded-xl font-bold text-sm tracking-[0.15em] uppercase inline-flex items-center justify-center gap-3 overflow-hidden"
                  style={{ background: submitted ? 'linear-gradient(125deg, #10b981, #059669)' : 'linear-gradient(125deg, #fbbf24, #f59e0b)', color: '#03030a', fontFamily: "'DM Sans', sans-serif", transition: 'background 0.4s' }}
                >
                  <Shimmer />
                  <motion.div animate={submitted ? { rotate: [0, 20, 0] } : { rotate: 0 }}>
                    <Send className="h-5 w-5" />
                  </motion.div>
                  {submitted ? 'Message Sent! ✓' : 'Send Message'}
                </motion.button>
              </form>
            </motion.div>

            {/* ── CONTACT INFO + MAP ── */}
            <div className="space-y-4">
              {contactInfo.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 40, scale: 0.95 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -5, borderColor: item.accent, boxShadow: `0 16px 50px ${item.accent}18` }}
                  className="p-5 rounded-2xl relative overflow-hidden cursor-default"
                  style={{ background: 'rgba(255,255,255,0.026)', border: '1px solid rgba(255,255,255,0.065)', backdropFilter: 'blur(10px)', transition: 'border-color 0.3s, box-shadow 0.3s' }}
                >
                  {/* Top glow line */}
                  <motion.div className="absolute top-0 left-0 h-px" style={{ background: `linear-gradient(to right, ${item.accent}, transparent)` }} initial={{ width: 0 }} whileInView={{ width: '100%' }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.1, duration: 0.8 }} />

                  <div className="flex items-center gap-4">
                    <motion.div
                      whileHover={{ rotate: 12, scale: 1.15 }}
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${item.accent}12`, border: `1px solid ${item.accent}25` }}
                    >
                      <item.icon className="h-5 w-5" style={{ color: item.accent }} />
                    </motion.div>
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-[0.16em] mb-1" style={{ color: 'rgba(255,255,255,0.3)', fontFamily: "'DM Sans', sans-serif" }}>{item.label}</p>
                      {item.href ? (
                        <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined} className="text-sm font-semibold break-all transition-colors" style={{ color: 'rgba(255,255,255,0.75)', fontFamily: "'DM Sans', sans-serif" }}
                          onMouseEnter={e => e.target.style.color = item.accent}
                          onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.75)'}
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm font-semibold" style={{ color: 'rgba(255,255,255,0.75)', fontFamily: "'DM Sans', sans-serif" }}>{item.value}</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Map */}
              <motion.div
                initial={{ opacity: 0, x: 40, scale: 0.95 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.45, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -5, borderColor: 'rgba(251,191,36,0.3)' }}
                className="rounded-2xl overflow-hidden relative"
                style={{ background: 'rgba(255,255,255,0.026)', border: '1px solid rgba(255,255,255,0.065)', padding: 6, transition: 'border-color 0.3s' }}
              >
                <motion.div className="absolute top-0 left-0 h-px w-full z-10" style={{ background: 'linear-gradient(to right, #fbbf24, transparent)' }} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.6 }} />
                <iframe
                  src="https://www.google.com/maps?q=946+Green+Lane,+Dagenham,+RM8+1BU,+UK&output=embed"
                  width="100%"
                  height="240"
                  style={{ border: 0, borderRadius: 14, filter: 'brightness(0.75) saturate(0.5) invert(0.05)' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Hope Accountancy Location"
                />
              </motion.div>
            </div>
          </div>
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
              <Send className="w-7 h-7 text-amber-400" />
            </motion.div>

            <div className="mb-6 leading-none" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2.4rem, 6vw, 4.8rem)' }}>
              {['PREFER TO TALK', 'DIRECTLY? CALL', 'OR WHATSAPP US'].map((line, li) => (
                <div key={li} style={{ overflow: 'hidden' }}>
                  <motion.div initial={{ y: '115%' }} whileInView={{ y: '0%' }} viewport={{ once: true }} transition={{ duration: 0.88, delay: li * 0.13, ease: [0.16, 1, 0.3, 1] }} style={li === 2 ? { color: '#fbbf24', textShadow: '0 0 40px rgba(251,191,36,0.5)' } : { color: '#f8f8ff' }}>
                    {line}
                  </motion.div>
                </div>
              ))}
            </div>

            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.55 }} className="text-lg mb-12" style={{ color: 'rgba(255,255,255,0.38)', fontFamily: "'DM Sans', sans-serif" }}>
              Mon–Fri 08:00 AM – 07:00 PM · 07440 747050
            </motion.p>

            <motion.a
              href="tel:07440747050"
              whileHover={{ scale: 1.06, boxShadow: '0 0 55px rgba(251,191,36,0.5)' }}
              whileTap={{ scale: 0.96 }}
              className="relative px-12 py-5 rounded-full font-bold text-sm tracking-[0.16em] uppercase inline-flex items-center gap-3 overflow-hidden"
              style={{ background: 'linear-gradient(125deg, #fbbf24, #f59e0b)', color: '#03030a', fontFamily: "'DM Sans', sans-serif", boxShadow: '0 0 45px rgba(251,191,36,0.4)', textDecoration: 'none' }}
            >
              <Shimmer />
              <Phone className="w-5 h-5" />
              Call Now
            </motion.a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}