import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BEARS_OPTIONS = [
  { id: 'ice',     emoji: '🐻‍❄️', name: 'Ice Bear', role: 'UI / UX Design',   color: '#a8d8f0', colorDark: '#5ab0e0', desc: 'Wireframes, prototypes & design systems', price: '$80/hr' },
  { id: 'panda',   emoji: '🐼',   name: 'Panda',    role: 'Front-end Dev',    color: '#d4d4d4', colorDark: '#a0a0a0', desc: 'React, Next.js & interactive UIs',         price: '$90/hr' },
  { id: 'grizzly', emoji: '🐻',   name: 'Grizz',    role: 'Back-end Dev',     color: '#e8a06a', colorDark: '#c8773a', desc: 'APIs, databases & cloud infrastructure',   price: '$95/hr' },
];

const SERVICES_LIST = ['Landing Page','Full SaaS Product','E-commerce Store','API & Backend','Design System','Mobile App UI'];

function BearSelector({ bear, selected, onToggle }) {
  return (
    <motion.button onClick={onToggle}
      whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
      style={{
        display: 'flex', alignItems: 'center', gap: '1rem',
        padding: '1rem', borderRadius: '1rem', width: '100%', textAlign: 'left',
        cursor: 'pointer', border: 'none', outline: 'none',
        background: selected ? `${bear.color}10` : 'rgba(255,255,255,0.03)',
        borderStyle: 'solid', borderWidth: 1,
        borderColor: selected ? `${bear.color}40` : 'rgba(255,255,255,0.07)',
        boxShadow: selected ? `0 0 30px ${bear.color}18` : 'none',
        transition: 'background 0.2s, border-color 0.2s, box-shadow 0.2s',
      }}
    >
      {/* Checkbox */}
      <motion.div
        animate={{ background: selected ? bear.colorDark : 'rgba(255,255,255,0.08)', borderColor: selected ? bear.colorDark : 'rgba(255,255,255,0.12)' }}
        style={{ width: 20, height: 20, borderRadius: 6, border: '2px solid', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        transition={{ duration: 0.2 }}
      >
        <AnimatePresence>
          {selected && (
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
              transition={{ type: 'spring', stiffness: 600, damping: 25 }}
              style={{ fontSize: '0.65rem', color: 'white', fontWeight: 900 }}>✓</motion.span>
          )}
        </AnimatePresence>
      </motion.div>
      <span style={{ fontSize: '1.875rem' }}>{bear.emoji}</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 700, fontSize: '0.875rem', color: 'white' }}>{bear.name}</div>
        <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)' }}>{bear.role}</div>
        <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.25)', marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{bear.desc}</div>
      </div>
      <span style={{ fontSize: '0.875rem', fontWeight: 900, flexShrink: 0, color: selected ? bear.color : 'rgba(255,255,255,0.25)', transition: 'color 0.2s' }}>{bear.price}</span>
    </motion.button>
  );
}

export default function Contact() {
  const [selectedBears, setSelectedBears] = useState([]);
  const [selectedService, setSelectedService] = useState('');
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const toggleBear = id => setSelectedBears(prev => prev.includes(id) ? prev.filter(b => b !== id) : [...prev, id]);
  const handleSubmit = e => { e.preventDefault(); if (selectedBears.length === 0) return; setSubmitted(true); };
  const totalBears = BEARS_OPTIONS.filter(b => selectedBears.includes(b.id));

  return (
    <section id="contact" style={{ position: 'relative', padding: '7rem 0', width: '100%', overflow: 'hidden' }}>
      {/* BG glow */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(ellipse 60% 50% at 50% 100%, rgba(99,102,241,0.08) 0%, transparent 70%)' }} />

      <div className="section-container" style={{ position: 'relative', zIndex: 10 }}>
        {/* Header — centered */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <span style={{ display: 'inline-block', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#a78bfa', marginBottom: '1rem' }}>
            Let's Build
          </span>
          <h2 style={{ fontSize: 'clamp(2rem,5vw,3rem)', fontWeight: 900, color: 'white', marginBottom: '1rem' }}>
            Assemble Your <span className="gradient-text-main">Bears 🐾</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.4)', maxWidth: '28rem', margin: '0 auto', fontSize: '0.875rem' }}>
            Pick the bears you need, tell us what you're building, and we'll be in touch faster than Grizz finishes a jar of honey.
          </p>
        </motion.div>

        {/* Two-column grid via CSS class */}
        <div className="contact-grid">
          {/* Left col */}
          <motion.div
            initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}
          >
            {/* Step 1 */}
            <div style={{ marginBottom: '2rem' }}>
              <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'rgba(255,255,255,0.6)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.12em' }}>
                Step 1 — Choose Your Bears
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {BEARS_OPTIONS.map(bear => (
                  <BearSelector key={bear.id} bear={bear} selected={selectedBears.includes(bear.id)} onToggle={() => toggleBear(bear.id)} />
                ))}
              </div>
            </div>

            {/* Step 2 */}
            <div>
              <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'rgba(255,255,255,0.6)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.12em' }}>
                Step 2 — What Are You Building?
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {SERVICES_LIST.map(srv => (
                  <button key={srv} onClick={() => setSelectedService(srv === selectedService ? '' : srv)}
                    style={{
                      padding: '0.5rem 1rem', borderRadius: '0.75rem',
                      fontSize: '0.875rem', fontWeight: 600, cursor: 'pointer',
                      background: selectedService === srv ? 'rgba(99,102,241,0.2)' : 'rgba(255,255,255,0.04)',
                      border: `1px solid ${selectedService === srv ? 'rgba(99,102,241,0.5)' : 'rgba(255,255,255,0.08)'}`,
                      color: selectedService === srv ? '#a78bfa' : 'rgba(255,255,255,0.45)',
                      transition: 'all 0.2s',
                    }}
                  >{srv}</button>
                ))}
              </div>
            </div>

            {/* Cart summary */}
            <AnimatePresence>
              {selectedBears.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 16, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                  style={{ marginTop: '1.5rem', padding: '1rem', borderRadius: '1rem', background: 'rgba(99,102,241,0.07)', border: '1px solid rgba(99,102,241,0.2)' }}
                >
                  <p style={{ fontSize: '0.7rem', fontWeight: 700, color: '#a78bfa', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    🛒 Your Dream Team
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {totalBears.map(b => (
                      <span key={b.id} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 12px', borderRadius: 9999, fontSize: '0.7rem', fontWeight: 700, background: `${b.color}15`, color: b.color, border: `1px solid ${b.color}25` }}>
                        {b.emoji} {b.name} <span style={{ color: 'rgba(255,255,255,0.3)' }}>· {b.price}</span>
                      </span>
                    ))}
                  </div>
                  {selectedService && (
                    <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', marginTop: 8 }}>
                      Building: <span style={{ color: 'rgba(255,255,255,0.7)', fontWeight: 700 }}>{selectedService}</span>
                    </p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Right col — form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}
          >
            <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'rgba(255,255,255,0.6)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.12em' }}>
              Step 3 — Tell Us More
            </p>

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div key="success"
                  initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '5rem 2rem', borderRadius: '1.5rem', background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.2)', minHeight: 400 }}
                >
                  <motion.div initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 400, damping: 20 }}
                    style={{ fontSize: '4.5rem', marginBottom: '1.5rem' }}>🐾</motion.div>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 900, color: 'white', marginBottom: 8 }}>The Bears are on it!</h3>
                  <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.875rem', maxWidth: '18rem' }}>
                    We'll review your project and get back within <span style={{ color: '#a78bfa', fontWeight: 700 }}>24 hours</span>. Honey on that.
                  </p>
                  <div style={{ display: 'flex', gap: 8, marginTop: '1.5rem' }}>
                    {totalBears.map(b => <span key={b.id} style={{ fontSize: '1.875rem' }} className="float-1">{b.emoji}</span>)}
                  </div>
                </motion.div>
              ) : (
                <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
                >
                  {[
                    { id: 'name',  label: 'Your Name',      type: 'text',  placeholder: 'e.g. Charlie Brown' },
                    { id: 'email', label: 'Email Address',   type: 'email', placeholder: 'charlie@acme.com' },
                  ].map(field => (
                    <div key={field.id}>
                      <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: 700, color: 'rgba(255,255,255,0.4)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                        {field.label}
                      </label>
                      <input id={field.id} type={field.type} placeholder={field.placeholder}
                        value={form[field.id]}
                        onChange={e => setForm(f => ({ ...f, [field.id]: e.target.value }))}
                        required
                        style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '0.75rem', fontSize: '0.875rem', color: 'white', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', outline: 'none', transition: 'border-color 0.2s' }}
                        onFocus={e => e.target.style.borderColor = 'rgba(99,102,241,0.5)'}
                        onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                      />
                    </div>
                  ))}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: 700, color: 'rgba(255,255,255,0.4)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                      Project Brief
                    </label>
                    <textarea id="message" rows={5}
                      placeholder="Tell the bears about your project... What are you building? Timeline? Budget?"
                      value={form.message}
                      onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                      required
                      style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '0.75rem', fontSize: '0.875rem', color: 'white', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', outline: 'none', resize: 'none', transition: 'border-color 0.2s', fontFamily: 'inherit' }}
                      onFocus={e => e.target.style.borderColor = 'rgba(99,102,241,0.5)'}
                      onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                    />
                  </div>
                  {selectedBears.length === 0 && (
                    <p style={{ fontSize: '0.75rem', color: 'rgba(251,146,60,0.8)' }}>⚠️ Please select at least one bear to proceed.</p>
                  )}
                  <motion.button type="submit"
                    disabled={selectedBears.length === 0}
                    whileHover={selectedBears.length > 0 ? { scale: 1.02 } : {}}
                    whileTap={selectedBears.length > 0 ? { scale: 0.98 } : {}}
                    style={{
                      width: '100%', padding: '1rem', borderRadius: '1rem', border: 'none',
                      fontWeight: 900, fontSize: '0.875rem', color: 'white', cursor: selectedBears.length > 0 ? 'pointer' : 'not-allowed',
                      opacity: selectedBears.length > 0 ? 1 : 0.4,
                      background: 'linear-gradient(135deg, #6366f1, #818cf8)',
                      boxShadow: selectedBears.length > 0 ? '0 0 40px rgba(99,102,241,0.4)' : 'none',
                      transition: 'opacity 0.2s, box-shadow 0.2s',
                    }}
                  >
                    Send the Signal 📡 {selectedBears.length > 0 && `(${selectedBears.length} Bear${selectedBears.length > 1 ? 's' : ''} Selected)`}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
