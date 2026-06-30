import { motion } from 'framer-motion';

const STATS = [
  { value: '3',    label: 'Expert Bears',      emoji: '🐻' },
  { value: '21+',  label: 'Projects Shipped',   emoji: '🚀' },
  { value: '100%', label: 'Honey Guarantee',    emoji: '🍯' },
  { value: '24h',  label: 'Response Time',      emoji: '⚡' },
];

export default function Stats() {
  return (
    <section style={{ padding: '4rem 0', width: '100%' }}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="stats-grid"
        >
          {STATS.map((stat, i) => (
            <motion.div key={stat.label}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                justifyContent: 'center', textAlign: 'center',
                padding: '1.5rem', borderRadius: '1rem',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <span style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{stat.emoji}</span>
              <span style={{ fontSize: '1.875rem', fontWeight: 900 }} className="gradient-text-main">{stat.value}</span>
              <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.35)', fontWeight: 600, marginTop: 4 }}>{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
