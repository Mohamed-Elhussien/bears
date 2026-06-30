import { motion } from 'framer-motion';

const bears = [
  { emoji: '🐻‍❄️', label: 'Ice Bear', floatClass: 'float-1' },
  { emoji: '🐼',    label: 'Panda',    floatClass: 'float-2' },
  { emoji: '🐻',    label: 'Grizzly',  floatClass: 'float-3' },
];

const stackVariants = {
  initial: { opacity: 0, y: 60 },
  animate: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.18, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  return (
    <section
      id="home"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(99,102,241,0.13) 0%, transparent 70%), #0f0f0f',
      }}
    >
      {/* Animated grid lines */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.2,
        backgroundImage: 'linear-gradient(rgba(99,102,241,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.15) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      {/* Stars */}
      {[...Array(30)].map((_, i) => (
        <div key={i} style={{
          position: 'absolute',
          width: (1 + (i % 2)) + 'px',
          height: (1 + (i % 2)) + 'px',
          borderRadius: '50%',
          background: 'white',
          top: ((i * 37) % 100) + '%',
          left: ((i * 53) % 100) + '%',
          animation: `twinkle ${2 + (i % 3)}s ease-in-out infinite`,
          animationDelay: (i % 3) + 's',
          opacity: 0.4 + (i % 4) * 0.15,
        }} />
      ))}

      {/* Content — centered column */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        width: '100%',
        maxWidth: '700px',
        padding: '0 1.5rem',
      }}>
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          style={{
            marginBottom: '1.5rem',
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.375rem 1rem', borderRadius: '9999px',
            fontSize: '0.875rem', fontWeight: 600,
            background: 'rgba(99,102,241,0.15)',
            border: '1px solid rgba(99,102,241,0.35)',
            color: '#a78bfa',
          }}
        >
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#a78bfa', display: 'inline-block' }} className="animate-pulse" />
          Available for Projects · 2026
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          style={{ fontSize: 'clamp(3.5rem, 10vw, 6rem)', fontWeight: 900, lineHeight: 1, marginBottom: '1rem', letterSpacing: '-0.02em' }}
        >
          <span className="gradient-text-main">PixelBit</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          style={{ fontSize: '1.25rem', fontWeight: 700, color: 'rgba(255,255,255,0.8)', marginBottom: '0.5rem' }}
        >
          A tiny agency with a big stack.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.4)', marginBottom: '3.5rem', maxWidth: '28rem' }}
        >
          Three bears. One mission. Delivering polished digital experiences from pixel to production.
        </motion.p>

        {/* Bear Stack Illustration */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: '1rem', marginBottom: '3.5rem' }}>
          {bears.map((bear, i) => (
            <motion.div
              key={bear.label}
              custom={i}
              variants={stackVariants}
              initial="initial"
              animate="animate"
              whileHover={{ scale: 1.15, transition: { duration: 0.3 } }}
              className={bear.floatClass}
            >
              <div style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
                padding: '1rem', borderRadius: '1.5rem', cursor: 'default',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.09)',
                backdropFilter: 'blur(10px)',
                marginBottom: i === 1 ? '28px' : '0',
              }}>
                <span style={{ fontSize: 'clamp(3rem,7vw,4.5rem)', userSelect: 'none' }}>{bear.emoji}</span>
                <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  {bear.label}
                </span>
              </div>
            </motion.div>
          ))}
          <div style={{
            position: 'absolute', bottom: -16, left: '50%', transform: 'translateX(-50%)',
            height: 1, width: 224, borderRadius: 9999,
            background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.5), transparent)',
          }} />
        </div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}
        >
          <a href="#team" style={{
            padding: '0.875rem 2rem', borderRadius: '1rem',
            fontWeight: 700, fontSize: '0.875rem', color: 'white',
            background: 'linear-gradient(135deg, #6366f1, #818cf8)',
            boxShadow: '0 0 30px rgba(99,102,241,0.35)',
            textDecoration: 'none', transition: 'transform 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            Meet the Bears 🐾
          </a>
          <a href="#contact" style={{
            padding: '0.875rem 2rem', borderRadius: '1rem',
            fontWeight: 700, fontSize: '0.875rem',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.12)',
            color: 'rgba(255,255,255,0.75)',
            textDecoration: 'none', transition: 'transform 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            Hire Us →
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        style={{ position: 'absolute', bottom: 32, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}
      >
        <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase' }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}
          style={{ width: 1, height: 40, borderRadius: 9999, background: 'linear-gradient(to bottom, rgba(99,102,241,0.6), transparent)' }}
        />
      </motion.div>
    </section>
  );
}
