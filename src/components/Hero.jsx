export default function Hero() {
  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #0a0f1a 0%, #111827 50%, #0f172a 100%)',
        position: 'relative',
        overflow: 'hidden',
        padding: '120px 24px 80px',
      }}
    >
      {/* Background grid */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(254,236,0,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(254,236,0,0.03) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
        pointerEvents: 'none',
      }} />

      {/* Glow */}
      <div style={{
        position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)',
        width: 600, height: 300,
        background: 'radial-gradient(ellipse, rgba(0,166,237,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 900, textAlign: 'center', position: 'relative', zIndex: 1 }}>
        {/* Badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: 'rgba(254,236,0,0.1)', border: '1px solid rgba(254,236,0,0.3)',
          borderRadius: 100, padding: '6px 16px', marginBottom: 32,
        }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#feec00', display: 'inline-block' }} />
          <span style={{ color: '#feec00', fontSize: 13, fontWeight: 500, letterSpacing: 1 }}>BETONELEM GYÁRTÁS ÉS KERESKEDELEM</span>
        </div>

        <h1 style={{
          fontSize: 'clamp(40px, 7vw, 80px)',
          fontWeight: 800,
          lineHeight: 1.1,
          letterSpacing: '-2px',
          margin: '0 0 24px',
          color: '#f8fafc',
        }}>
          UNI-CITY{' '}
          <span style={{ color: '#feec00' }}>Kft.</span>
        </h1>

        <p style={{
          fontSize: 'clamp(16px, 2vw, 20px)',
          color: '#94a3b8',
          maxWidth: 620,
          margin: '0 auto 48px',
          lineHeight: 1.7,
        }}>
          Betonelem gyártás, kereskedelem és telephely létesítés — megbízható minőség, modern kapacitás.
        </p>

        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a
            href="#about"
            style={{
              background: '#feec00', color: '#111827',
              padding: '14px 32px', borderRadius: 8,
              textDecoration: 'none', fontWeight: 700, fontSize: 15,
              transition: 'transform 0.2s, box-shadow 0.2s',
              boxShadow: '0 4px 24px rgba(254,236,0,0.25)',
            }}
            onMouseEnter={e => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = '0 8px 32px rgba(254,236,0,0.35)' }}
            onMouseLeave={e => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = '0 4px 24px rgba(254,236,0,0.25)' }}
          >
            Tudjon meg többet
          </a>
          <a
            href="#contact"
            style={{
              background: 'transparent', color: '#f1f5f9',
              padding: '14px 32px', borderRadius: 8,
              textDecoration: 'none', fontWeight: 600, fontSize: 15,
              border: '1px solid rgba(255,255,255,0.15)',
              transition: 'border-color 0.2s',
            }}
            onMouseEnter={e => e.target.style.borderColor = 'rgba(254,236,0,0.4)'}
            onMouseLeave={e => e.target.style.borderColor = 'rgba(255,255,255,0.15)'}
          >
            Kapcsolat
          </a>
        </div>

        {/* Stats */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 24, marginTop: 80,
          borderTop: '1px solid rgba(255,255,255,0.06)',
          paddingTop: 40,
        }}>
          {[
            { value: '123M+', label: 'Ft elnyert támogatás' },
            { value: '149,9M', label: 'Ft forgóeszköz hitel' },
            { value: '2019', label: 'Telephely létesítés, Pásztó' },
          ].map(s => (
            <div key={s.label}>
              <div style={{ fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 800, color: '#feec00', lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: 13, color: '#64748b', marginTop: 6 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
