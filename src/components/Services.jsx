import { motion } from 'framer-motion';

const services = [
  {
    bear: '🐻‍❄️', name: 'Ice Bear', role: 'UI / UX Design',
    color: '#a8d8f0', colorBg: 'rgba(168,216,240,0.07)',
    colorBorder: 'rgba(168,216,240,0.2)', colorGlow: 'rgba(168,216,240,0.12)',
    bullets: ['Wireframing & Prototyping','Design Systems & Figma','Motion Design & Micro-interactions','User Research & Testing'],
    desc: 'Cold. Precise. Minimalist. Ice Bear crafts interfaces so clean, they could be served on ice.',
  },
  {
    bear: '🐼', name: 'Panda', role: 'Front-end Development',
    color: '#d4d4d4', colorBg: 'rgba(212,212,212,0.07)',
    colorBorder: 'rgba(212,212,212,0.2)', colorGlow: 'rgba(212,212,212,0.08)',
    bullets: ['React.js & Next.js SPAs','Tailwind CSS & Animations','Performance Optimization','Component Libraries'],
    desc: 'Black & white, no grey areas in code. Panda transforms designs into pixel-perfect React experiences.',
  },
  {
    bear: '🐻', name: 'Grizzly', role: 'Back-end Development',
    color: '#e8a06a', colorBg: 'rgba(232,160,106,0.07)',
    colorBorder: 'rgba(232,160,106,0.2)', colorGlow: 'rgba(232,160,106,0.12)',
    bullets: ['Node.js & REST / GraphQL APIs','PostgreSQL & MongoDB','Cloud Infra (AWS, Vercel)','Auth & Security'],
    desc: 'Big, powerful, reliable. Grizzly builds backends that never sleep — just like him.',
  },
];

export default function Services() {
  return (
    <section id="services" style={{ position: 'relative', padding: '7rem 0', width: '100%' }}>
      <div className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: '5rem' }}
        >
          <span style={{ display: 'inline-block', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#a78bfa', marginBottom: '1rem' }}>
            What We Do
          </span>
          <h2 style={{ fontSize: 'clamp(2rem,5vw,3rem)', fontWeight: 900, color: 'white', marginBottom: '1rem' }}>
            Three Bears, <span className="gradient-text-main">One Stack</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.4)', maxWidth: '32rem', margin: '0 auto', fontSize: '1rem' }}>
            Together we cover the full product lifecycle — from first sketch to deployed application.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="bears-grid">
          {services.map((s, i) => (
            <motion.div key={s.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              style={{
                position: 'relative', borderRadius: '1.5rem', padding: '2rem', overflow: 'hidden',
                background: s.colorBg, border: `1px solid ${s.colorBorder}`,
                boxShadow: `0 0 50px ${s.colorGlow}`,
              }}
            >
              {/* Top */}
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                <span style={{ fontSize: '3rem' }}>{s.bear}</span>
                <span style={{ fontSize: '0.7rem', fontWeight: 700, padding: '4px 12px', borderRadius: 9999, background: `${s.color}20`, color: s.color }}>
                  {s.role}
                </span>
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 900, color: 'white', marginBottom: '0.75rem' }}>{s.name}</h3>
              <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.5)', marginBottom: '1.5rem', lineHeight: 1.6 }}>{s.desc}</p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {s.bullets.map(b => (
                  <li key={b} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>
                    <span style={{ color: s.color }}>▸</span> {b}
                  </li>
                ))}
              </ul>
              {/* Corner glow */}
              <div style={{ position: 'absolute', bottom: -40, right: -40, width: 160, height: 160, borderRadius: '50%', filter: 'blur(48px)', opacity: 0.2, background: s.color, pointerEvents: 'none' }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
