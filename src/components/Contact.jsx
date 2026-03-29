export default function Contact() {
  return (
    <section id="contact" style={{ padding: '100px 24px', background: '#111827' }}>
      <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
        <span style={{ color: '#feec00', fontSize: 13, fontWeight: 600, letterSpacing: 2, textTransform: 'uppercase' }}>
          Kapcsolat
        </span>
        <h2 style={{
          fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800,
          color: '#f8fafc', margin: '12px 0 16px', letterSpacing: '-1px',
        }}>
          Vegye fel velünk a <span style={{ color: '#feec00' }}>kapcsolatot</span>
        </h2>
        <p style={{ color: '#64748b', fontSize: 15, lineHeight: 1.7, marginBottom: 48 }}>
          Kérdése van betonelem gyártással vagy kereskedelemmel kapcsolatban? Szívesen állunk rendelkezésére.
        </p>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 20, marginBottom: 48,
        }}>
          {[
            { icon: '📍', label: 'Cím', value: '3060 Pásztó\nHRSZ: 0169/186' },
            { icon: '🏢', label: 'Cégnév', value: 'UNI-CITY Betonelem Gyártó és Kereskedelmi Kft.' },
            { icon: '🇭🇺', label: 'Ország', value: 'Magyarország' },
          ].map(item => (
            <div
              key={item.label}
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 14, padding: 24,
              }}
            >
              <div style={{ fontSize: 28, marginBottom: 12 }}>{item.icon}</div>
              <div style={{ color: '#64748b', fontSize: 12, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 6 }}>{item.label}</div>
              <div style={{ color: '#e2e8f0', fontSize: 14, lineHeight: 1.6, whiteSpace: 'pre-line' }}>{item.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
