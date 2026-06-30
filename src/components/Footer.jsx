export default function Footer() {
  return (
    <footer style={{ position: 'relative', padding: '3rem 0', borderTop: '1px solid rgba(255,255,255,0.05)', width: '100%' }}>
      <div className="section-container">
        <div style={{
          display: 'flex', flexWrap: 'wrap', alignItems: 'center',
          justifyContent: 'space-between', gap: '1.5rem',
        }}>
          {/* Brand */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: '1.5rem' }}>🐾</span>
            <span style={{ fontWeight: 900, color: 'rgba(255,255,255,0.8)', fontSize: '1.125rem' }}>PixelBit</span>
          </div>

          {/* Copyright */}
          <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.25)', textAlign: 'center' }}>
            Three bears. One stack. Zero compromises.<br />
            © 2026 PixelBit Creative Mini-Agency. All paws reserved.
          </p>

          {/* Floating bears */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '1.5rem' }}>
            <span className="float-1" style={{ display: 'inline-block' }}>🐻‍❄️</span>
            <span className="float-2" style={{ display: 'inline-block' }}>🐼</span>
            <span className="float-3" style={{ display: 'inline-block' }}>🐻</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
