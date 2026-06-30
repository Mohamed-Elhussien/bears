import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { href: '#home',    label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#team',    label: 'The Bears' },
  { href: '#contact', label: 'Hire Us' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'fixed', top: 16, left: 0, right: 0, zIndex: 50,
        display: 'flex', justifyContent: 'center',
        padding: '0 1rem',
        pointerEvents: 'none',
      }}
    >
      {/* Inner pill — max-width centered */}
      <div style={{
        width: '100%', maxWidth: '56rem',
        pointerEvents: 'auto',
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0.75rem 1.5rem', borderRadius: '1rem',
          background: scrolled ? 'rgba(15,15,15,0.88)' : 'rgba(15,15,15,0.55)',
          border: '1px solid rgba(255,255,255,0.08)',
          backdropFilter: 'blur(20px)',
          boxShadow: scrolled ? '0 8px 40px rgba(0,0,0,0.4)' : 'none',
          transition: 'background 0.3s, box-shadow 0.3s',
        }}>
          {/* Logo */}
          <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 900, fontSize: '1.125rem', textDecoration: 'none' }}>
            <span style={{ fontSize: '1.5rem' }}>🐾</span>
            <span className="gradient-text-main">PixelBit</span>
          </a>

          {/* Desktop links */}
          <ul style={{ display: 'flex', alignItems: 'center', gap: 4, listStyle: 'none', margin: 0, padding: 0 }}
            className="hide-mobile">
            {NAV_LINKS.map(link => (
              <li key={link.href}>
                <a href={link.href} style={{
                  padding: '0.5rem 1rem', borderRadius: '0.75rem',
                  fontSize: '0.875rem', fontWeight: 600, color: 'rgba(255,255,255,0.5)',
                  textDecoration: 'none', transition: 'color 0.2s',
                  display: 'block',
                }}
                  onMouseEnter={e => e.currentTarget.style.color = 'white'}
                  onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.5)'}
                >{link.label}</a>
              </li>
            ))}
          </ul>

          {/* CTA + hamburger */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <a href="#contact" className="hide-mobile" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '0.625rem 1.25rem', borderRadius: '0.75rem',
              fontSize: '0.875rem', fontWeight: 700, color: 'white',
              background: 'linear-gradient(135deg, #6366f1, #818cf8)',
              boxShadow: '0 0 20px rgba(99,102,241,0.3)',
              textDecoration: 'none', transition: 'transform 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            >Get a Quote</a>

            <button className="show-mobile" onClick={() => setMenuOpen(v => !v)}
              style={{ display: 'none', flexDirection: 'column', gap: 5, padding: 8, background: 'none', border: 'none', cursor: 'pointer' }}
              aria-label="Toggle menu">
              {[0, 1, 2].map(i => (
                <motion.span key={i}
                  style={{ display: 'block', width: 20, height: 2, background: 'rgba(255,255,255,0.6)', borderRadius: 9999 }}
                  animate={menuOpen
                    ? i === 0 ? { rotate: 45, y: 7 } : i === 1 ? { opacity: 0 } : { rotate: -45, y: -7 }
                    : { rotate: 0, y: 0, opacity: 1 }}
                  transition={{ duration: 0.25 }}
                />
              ))}
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              style={{
                marginTop: 8, padding: '1rem',
                borderRadius: '1rem',
                background: 'rgba(15,15,15,0.96)',
                border: '1px solid rgba(255,255,255,0.08)',
                backdropFilter: 'blur(20px)',
                display: 'flex', flexDirection: 'column', gap: 4,
              }}
            >
              {NAV_LINKS.map(link => (
                <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}
                  style={{
                    padding: '0.75rem 1rem', borderRadius: '0.75rem',
                    fontSize: '0.875rem', fontWeight: 600, color: 'rgba(255,255,255,0.6)',
                    textDecoration: 'none',
                  }}
                >{link.label}</a>
              ))}
              <div style={{ height: 1, background: 'rgba(255,255,255,0.07)', margin: '4px 0' }} />
              <a href="#contact" onClick={() => setMenuOpen(false)}
                style={{
                  padding: '0.75rem 1rem', borderRadius: '0.75rem',
                  fontSize: '0.875rem', fontWeight: 700, color: 'white',
                  background: 'linear-gradient(135deg, #6366f1, #818cf8)',
                  textDecoration: 'none', textAlign: 'center',
                }}
              >Get a Quote</a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile-responsive styles via a style tag */}
      <style>{`
        @media (min-width: 768px) {
          .hide-mobile { display: flex !important; }
          .show-mobile { display: none !important; }
        }
        @media (max-width: 767px) {
          .hide-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
      `}</style>
    </motion.nav>
  );
}
