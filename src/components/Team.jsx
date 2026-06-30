import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ToggleSwitch from './ToggleSwitch';

const BEARS = [
  {
    id: 'ice', emoji: '🐻‍❄️',
    funName: 'Ice Bear', proName: 'Ivan Kowalski',
    role: 'UI / UX Designer', proTitle: 'Senior Product Designer',
    funTagline: 'Ice Bear speaks in third person. And in code.',
    proTagline: '6 years crafting elegant digital experiences for SaaS & e-commerce.',
    color: '#a8d8f0', colorDark: '#5ab0e0',
    colorBg: 'rgba(168,216,240,0.06)', colorBorder: 'rgba(168,216,240,0.18)',
    proColorBg: 'rgba(14,30,45,0.92)', proColorBorder: 'rgba(90,176,224,0.3)',
    funSkills: ['🖌️ Figma Wizard','🎬 Motion Design','🧊 Cool under pressure','✨ Pixel Perfectionist'],
    proSkills: ['Figma','Adobe XD','Framer','Prototyping','Design Systems','A/B Testing'],
    proProjects: [
      { title: 'SnowFlake SaaS', desc: 'End-to-end product design, DS v3', href: '#', tag: 'Case Study' },
      { title: 'ArcticPay UI Kit', desc: '200+ component Figma library', href: '#', tag: 'Open Source' },
      { title: 'FjordCommerce', desc: 'E-commerce UX redesign, +38% CVR', href: '#', tag: 'Portfolio' },
    ],
    funFact: "Ice Bear once redesigned a client's app in Figma while making perfect ramen simultaneously.",
    availability: 'Open to work',
    avatarBg: 'linear-gradient(135deg, #c8eaf8, #6ec6f0)',
  },
  {
    id: 'panda', emoji: '🐼',
    funName: 'Panda', proName: 'Pan Wei',
    role: 'Front-end Developer', proTitle: 'React / Next.js Engineer',
    funTagline: 'Currently in a situationship with JavaScript.',
    proTagline: '5 years building performant, accessible React applications for product teams.',
    color: '#d4d4d4', colorDark: '#a0a0a0',
    colorBg: 'rgba(212,212,212,0.06)', colorBorder: 'rgba(212,212,212,0.18)',
    proColorBg: 'rgba(20,20,20,0.96)', proColorBorder: 'rgba(180,180,180,0.25)',
    funSkills: ['⚛️ React Enthusiast','🌙 Dark Mode Evangelist','☕ Runs on Bamboo Tea','🐛 Bug Whisperer'],
    proSkills: ['React','Next.js','TypeScript','Tailwind CSS','Zustand','Vitest'],
    proProjects: [
      { title: 'BambooApp', desc: 'React + Zustand task management SPA', href: '#', tag: 'GitHub' },
      { title: 'PanDash', desc: 'Real-time analytics dashboard, Next.js 14', href: '#', tag: 'Live' },
      { title: 'MonoKit UI', desc: 'Headless component library, 1.2k ⭐', href: '#', tag: 'Open Source' },
    ],
    funFact: 'Panda once fixed a production bug while eating bamboo shoots. The shoots were optional.',
    availability: 'Open to work',
    avatarBg: 'linear-gradient(135deg, #f0f0f0, #b0b0b0)',
  },
  {
    id: 'grizzly', emoji: '🐻',
    funName: 'Grizz', proName: 'Gary Brown',
    role: 'Back-end Developer', proTitle: 'Node.js / Cloud Engineer',
    funTagline: 'He speaks fluent HTTP and sarcasm.',
    proTagline: '7 years building scalable APIs and cloud infrastructure for high-traffic products.',
    color: '#e8a06a', colorDark: '#c8773a',
    colorBg: 'rgba(232,160,106,0.06)', colorBorder: 'rgba(232,160,106,0.18)',
    proColorBg: 'rgba(30,18,10,0.96)', proColorBorder: 'rgba(200,119,58,0.3)',
    funSkills: ['🍯 API Honey Collector','🔥 Firewall Hugger','💾 Database Whisperer','☁️ Cloud Native'],
    proSkills: ['Node.js','PostgreSQL','Redis','AWS','Docker','GraphQL'],
    proProjects: [
      { title: 'HoneyPot API', desc: 'GraphQL API, 50k req/min, Redis cache', href: '#', tag: 'GitHub' },
      { title: 'BearCloud Infra', desc: 'AWS ECS deployment pipeline, IaC', href: '#', tag: 'DevOps' },
      { title: 'GrizzDB ORM', desc: 'Lightweight TypeScript ORM for Postgres', href: '#', tag: 'Open Source' },
    ],
    funFact: "Grizz once load-tested his own API by inviting all his friends. The API held. The pizza didn't.",
    availability: 'Freelance only',
    avatarBg: 'linear-gradient(135deg, #f0c090, #c87840)',
  },
];

function SkillBadge({ label, color, isPro }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      padding: '4px 12px', borderRadius: 9999,
      fontSize: '0.7rem', fontWeight: 700,
      background: isPro ? `${color}18` : 'rgba(255,255,255,0.07)',
      color: isPro ? color : 'rgba(255,255,255,0.65)',
      border: `1px solid ${isPro ? `${color}30` : 'rgba(255,255,255,0.08)'}`,
    }}>{label}</span>
  );
}

function ProjectLink({ project, color }) {
  return (
    <a href={project.href}
      style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0.75rem', borderRadius: '0.75rem',
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.07)',
        textDecoration: 'none', transition: 'background 0.2s, border-color 0.2s',
      }}
      onMouseEnter={e => { e.currentTarget.style.background = `${color}12`; e.currentTarget.style.borderColor = `${color}30`; }}
      onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; }}
    >
      <div>
        <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'white' }}>{project.title}</div>
        <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>{project.desc}</div>
      </div>
      <span style={{ fontSize: '0.7rem', fontWeight: 700, padding: '4px 10px', borderRadius: '0.5rem', background: `${color}20`, color, marginLeft: 12, flexShrink: 0 }}>
        {project.tag}
      </span>
    </a>
  );
}

function BearCard({ bear }) {
  const [isPro, setIsPro] = useState(false);

  return (
    <motion.div
      layout
      style={{
        position: 'relative', borderRadius: '1.5rem', overflow: 'hidden',
        border: `1px solid ${isPro ? bear.proColorBorder : bear.colorBorder}`,
        background: isPro ? bear.proColorBg : bear.colorBg,
        boxShadow: `0 0 60px ${bear.color}${isPro ? '22' : '12'}`,
        transition: 'background 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease',
        width: '100%',
      }}
      transition={{ layout: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
      whileHover={{ y: -4, transition: { duration: 0.25 } }}
    >
      {/* Top bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.5rem 1.5rem 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: bear.color }} className="animate-pulse" />
          <span style={{ fontSize: '0.65rem', fontWeight: 700, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            {bear.availability}
          </span>
        </div>
        <ToggleSwitch isOn={isPro} onToggle={() => setIsPro(v => !v)} colorOn={bear.colorDark} label={`Toggle ${bear.funName} mode`} />
      </div>

      {/* Body */}
      <div style={{ padding: '1.5rem' }}>
        {/* Avatar + name */}
        <AnimatePresence mode="wait">
          <motion.div key={isPro ? 'pro-h' : 'fun-h'}
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem' }}>
              <motion.div
                animate={isPro ? { borderRadius: '12px' } : { borderRadius: '9999px' }}
                transition={{ duration: 0.4 }}
                style={{
                  position: 'relative', width: 80, height: 80, flexShrink: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '3rem', background: bear.avatarBg, boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
                }}
              >
                {bear.emoji}
                {isPro && (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
                    style={{
                      position: 'absolute', bottom: -4, right: -4, width: 24, height: 24,
                      borderRadius: '50%', background: bear.colorDark,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '0.75rem', fontWeight: 900, color: 'white',
                    }}>✓</motion.div>
                )}
              </motion.div>
              <div>
                <h3 style={{
                  fontSize: '1.25rem', fontWeight: 900,
                  color: isPro ? bear.color : 'white',
                  fontFamily: isPro ? "'Space Grotesk', sans-serif" : 'inherit',
                }}>{isPro ? bear.proName : bear.funName}</h3>
                <p style={{ fontSize: '0.7rem', fontWeight: 700, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>
                  {isPro ? bear.proTitle : bear.role}
                </p>
              </div>
            </div>
            <p style={{
              fontSize: '0.875rem', lineHeight: 1.6, marginBottom: '1.25rem',
              color: isPro ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.5)',
              fontFamily: isPro ? "'Space Grotesk', sans-serif" : 'inherit',
            }}>{isPro ? bear.proTagline : bear.funTagline}</p>
          </motion.div>
        </AnimatePresence>

        {/* Divider */}
        <div style={{ height: 1, marginBottom: '1.25rem', background: `linear-gradient(90deg, ${bear.color}30, transparent)` }} />

        {/* Skills */}
        <AnimatePresence mode="wait">
          <motion.div key={isPro ? 'pro-sk' : 'fun-sk'}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, delay: 0.05 }}
          >
            <p style={{ fontSize: '0.65rem', fontWeight: 700, color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '0.75rem' }}>
              {isPro ? 'Tech Stack' : 'Special Moves'}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: '1.5rem' }}>
              {(isPro ? bear.proSkills : bear.funSkills).map(s => (
                <SkillBadge key={s} label={s} color={bear.color} isPro={isPro} />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Projects / Fun fact */}
        <AnimatePresence mode="wait">
          {isPro ? (
            <motion.div key="pro-proj"
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35, delay: 0.08 }}
            >
              <p style={{ fontSize: '0.65rem', fontWeight: 700, color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '0.75rem', fontFamily: "'Space Grotesk', sans-serif" }}>
                Featured Projects
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {bear.proProjects.map(proj => <ProjectLink key={proj.title} project={proj} color={bear.color} />)}
              </div>
            </motion.div>
          ) : (
            <motion.div key="fun-fact"
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35, delay: 0.08 }}
              style={{ borderRadius: '1rem', padding: '1rem', background: `${bear.color}0d`, border: `1px dashed ${bear.color}30` }}
            >
              <p style={{ fontSize: '0.7rem', fontWeight: 700, color: bear.color, marginBottom: 6 }}>🐾 Bear Lore</p>
              <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>{bear.funFact}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom accent bar */}
      <div style={{
        height: 4, width: '100%',
        background: `linear-gradient(90deg, transparent, ${bear.color}, transparent)`,
        opacity: isPro ? 0.6 : 0.25,
        transition: 'opacity 0.4s ease',
      }} />
    </motion.div>
  );
}

export default function Team() {
  return (
    <section id="team" style={{ position: 'relative', padding: '7rem 0', width: '100%' }}>
      {/* BG glow */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 70% 40% at 50% 50%, rgba(99,102,241,0.05) 0%, transparent 70%)',
      }} />

      <div className="section-container" style={{ position: 'relative', zIndex: 10 }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: '1.5rem' }}
        >
          <span style={{ display: 'inline-block', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#a78bfa', marginBottom: '1rem' }}>
            The Team
          </span>
          <h2 style={{ fontSize: 'clamp(2rem,5vw,3rem)', fontWeight: 900, color: 'white', marginBottom: '1rem' }}>
            Meet the <span className="gradient-text-main">Bears</span>
          </h2>
        </motion.div>

        {/* Toggle hint */}
        <motion.div
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ delay: 0.3 }}
          style={{ display: 'flex', justifyContent: 'center', marginBottom: '3.5rem' }}
        >
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '0.5rem 1.25rem', borderRadius: 9999,
            fontSize: '0.75rem', fontWeight: 600,
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            color: 'rgba(255,255,255,0.4)',
          }}>
            <span style={{ display: 'inline-block' }} className="animate-bounce">👆</span>
            Flip the toggle to switch between{' '}
            <span style={{ color: '#a78bfa', fontWeight: 700 }}>Fun</span> and{' '}
            <span style={{ color: '#a78bfa', fontWeight: 700 }}>Professional</span> mode
          </div>
        </motion.div>

        {/* Bear cards — responsive grid via CSS class */}
        <div className="bears-grid">
          {BEARS.map((bear, i) => (
            <motion.div key={bear.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.14, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              style={{ width: '100%' }}
            >
              <BearCard bear={bear} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
