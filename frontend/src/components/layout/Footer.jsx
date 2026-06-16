import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Facebook, Twitter, Linkedin, Instagram, Sparkles } from 'lucide-react';
import { useEffect, useRef } from 'react';

/* ── Mini Galaxy Canvas for footer ── */
const FooterGalaxy = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf, t = 0;
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener('resize', resize);

    const stars = Array.from({ length: 120 }, () => ({
      x: Math.random(), y: Math.random(),
      r: Math.random() * 1.2 + 0.2,
      gold: Math.random() > 0.8,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.0003 + 0.0001,
    }));

    const draw = () => {
      t += 0.005;
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      const grad = ctx.createRadialGradient(W * 0.5, H * 0.3, 0, W * 0.5, H * 0.3, W * 0.5);
      grad.addColorStop(0, 'rgba(251,191,36,0.04)');
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      stars.forEach(s => {
        const pulse = 0.5 + 0.5 * Math.sin(t * s.speed * 200 + s.phase);
        ctx.beginPath();
        ctx.arc(s.x * W, s.y * H, s.r * pulse, 0, Math.PI * 2);
        ctx.fillStyle = s.gold
          ? `rgba(251,191,36,${0.45 * pulse})`
          : `rgba(255,255,255,${0.28 * pulse})`;
        ctx.fill();
      });

      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
};

/* ── Dust particles ── */
const DustField = () => {
  const particles = useRef(
    Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 1.8 + 0.5,
      delay: Math.random() * 8,
      dur: Math.random() * 10 + 10,
      gold: Math.random() > 0.6,
      drift: (Math.random() - 0.5) * 25,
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
          animate={{ y: [0, -50, 0], x: [0, p.drift, 0], opacity: [0, p.gold ? 0.8 : 0.35, 0], scale: [0.5, 1.6, 0.5] }}
          transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
};

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  const services = [
    'Bookkeeping', 'Tax Returns', 'Payroll Services',
    'VAT Returns', 'Tax Planning', 'Company Accounts',
  ];

  const socials = [
    { Icon: Facebook, testId: 'social-facebook', href: '#' },
    { Icon: Twitter, testId: 'social-twitter', href: '#' },
    { Icon: Linkedin, testId: 'social-linkedin', href: '#' },
    { Icon: Instagram, testId: 'social-instagram', href: '#' },
  ];

  const contactItems = [
    { icon: Phone, label: 'Phone / WhatsApp', testId: 'footer-phone', href: 'tel:07440747050', text: '07440 747050' },
    { icon: Mail, label: 'Email', testId: 'footer-email', href: 'mailto:info@hopeaccountancy.co.uk', text: 'info@hopeaccountancy.co.uk' },
    { icon: MapPin, label: 'Address', text: '946 Green Lane, Dagenham, RM8 1BU, UK' },
    { icon: Clock, label: 'Opening Hours', text: 'Mon–Fri: 08:00 AM – 07:00 PM' },
  ];

  return (
    <footer
      data-testid="main-footer"
      className="relative overflow-hidden"
      style={{ background: '#060610' }}
    >
      {/* Galaxy background */}
      <FooterGalaxy />
      <DustField />

      {/* Top border glow line */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(251,191,36,0.5), transparent)' }} />

      {/* Center nebula */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-64 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(251,191,36,0.06) 0%, transparent 70%)', filter: 'blur(40px)' }} />

      {/* Orbit ring decoration */}
      <div className="absolute -top-40 -right-40 pointer-events-none">
        <motion.div
          className="w-96 h-96 rounded-full"
          style={{ border: '1px solid rgba(251,191,36,0.06)' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-amber-400"
            style={{ boxShadow: '0 0 8px rgba(251,191,36,0.9)' }} />
        </motion.div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-14">
        {/* Main Content */}
        <div className="py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            {/* Logo — same style as Header */}
            <Link to="/" className="flex items-center gap-3">
              <img
                src="/Hope-Logo.png"
                alt="123 Tax Accountant Logo"
                className="w-24 h-24 object-contain"
              />
              <span className="font-black text-lg text-white" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.05em' }}>
                123 Tax Accountant
              </span>
            </Link>

            <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.42)', fontFamily: "'DM Sans', sans-serif" }}>
              Premium accounting solutions helping UK businesses stay compliant, save time, and grow confidently.
            </p>

            {/* Socials */}
            <div className="flex gap-3">
              {socials.map(({ Icon, testId, href }, i) => (
                <motion.a
                  key={testId}
                  href={href}
                  data-testid={testId}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.07, type: 'spring', stiffness: 220 }}
                  whileHover={{ y: -5, borderColor: 'rgba(251,191,36,0.5)', color: '#fbbf24', boxShadow: '0 8px 24px rgba(251,191,36,0.2)' }}
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.45)' }}
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mb-6">
              <div className="h-px mb-4 w-10" style={{ background: 'linear-gradient(to right, #fbbf24, transparent)' }} />
              <h3 className="font-black text-white text-sm tracking-[0.15em] uppercase" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>Quick Links</h3>
            </div>
            <ul className="space-y-3">
              {quickLinks.map((link, i) => (
                <motion.li
                  key={link.path}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.07 }}
                >
                  <Link to={link.path} data-testid={`footer-link-${link.name.toLowerCase().replace(' ', '-')}`}>
                    <motion.span
                      className="text-sm inline-flex items-center gap-2 group"
                      style={{ color: 'rgba(255,255,255,0.42)', fontFamily: "'DM Sans', sans-serif" }}
                      whileHover={{ x: 7, color: '#fbbf24' }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      <span className="w-1 h-1 rounded-full bg-amber-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {link.name}
                    </motion.span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mb-6">
              <div className="h-px mb-4 w-10" style={{ background: 'linear-gradient(to right, #fbbf24, transparent)' }} />
              <h3 className="font-black text-white text-sm tracking-[0.15em] uppercase" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>Our Services</h3>
            </div>
            <ul className="space-y-3">
              {services.map((service, i) => (
                <motion.li
                  key={service}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.07 }}
                >
                  <Link to="/services">
                    <motion.span
                      className="text-sm inline-flex items-center gap-2 group"
                      style={{ color: 'rgba(255,255,255,0.42)', fontFamily: "'DM Sans', sans-serif" }}
                      whileHover={{ x: 7, color: '#fbbf24' }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      <span className="w-1 h-1 rounded-full bg-amber-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {service}
                    </motion.span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mb-6">
              <div className="h-px mb-4 w-10" style={{ background: 'linear-gradient(to right, #fbbf24, transparent)' }} />
              <h3 className="font-black text-white text-sm tracking-[0.15em] uppercase" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>Contact Us</h3>
            </div>
            <ul className="space-y-5">
              {contactItems.map(({ icon: Icon, label, testId, href, text }, i) => (
                <motion.li
                  key={label}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.09 }}
                  className="flex items-start gap-3"
                >
                  <motion.div
                    whileHover={{ rotate: 10, scale: 1.15 }}
                    className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: 'rgba(251,191,36,0.07)', border: '1px solid rgba(251,191,36,0.15)' }}
                  >
                    <Icon className="w-4 h-4 text-amber-400" />
                  </motion.div>
                  <div>
                    <p className="text-xs mb-1 uppercase tracking-wider" style={{ color: 'rgba(255,255,255,0.28)', fontFamily: "'DM Sans', sans-serif" }}>{label}</p>
                    {href ? (
                      <a
                        href={href}
                        data-testid={testId}
                        className="text-sm break-all transition-colors"
                        style={{ color: 'rgba(255,255,255,0.7)', fontFamily: "'DM Sans', sans-serif" }}
                        onMouseEnter={e => e.target.style.color = '#fbbf24'}
                        onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.7)'}
                      >
                        {text}
                      </a>
                    ) : (
                      <p className="text-sm" style={{ color: 'rgba(255,255,255,0.7)', fontFamily: "'DM Sans', sans-serif" }}>{text}</p>
                    )}
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-2"
          >
            <Sparkles className="w-3 h-3 text-amber-400" />
            <p className="text-xs" style={{ color: 'rgba(255,255,255,0.28)', fontFamily: "'DM Sans', sans-serif" }}>
              © {currentYear} Hope Accountancy. All rights reserved.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="flex gap-6"
          >
            {[{ label: 'Privacy Policy', to: '/privacy' }, { label: 'Terms of Service', to: '/terms' }].map(({ label, to }) => (
              <Link key={to} to={to}>
                <motion.span
                  className="text-xs transition-colors"
                  style={{ color: 'rgba(255,255,255,0.28)', fontFamily: "'DM Sans', sans-serif" }}
                  whileHover={{ color: '#fbbf24' }}
                >
                  {label}
                </motion.span>
              </Link>
            ))}
          </motion.div>
        </div>
      </div>
    </footer>
  );
};
