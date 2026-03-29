const features = [
  {
    icon: '🏗️',
    title: 'Betonelem Gyártás',
    desc: 'Korszerű betonüzemi kapacitás Pásztón, minőségi betonelem gyártás ipari és építőipari igényekre.',
  },
  {
    icon: '🚛',
    title: 'Kereskedelem',
    desc: 'Betonelem termékek értékesítése és kereskedelme megbízható partnereknek, versenyképes árakon.',
  },
  {
    icon: '⚙️',
    title: 'Modern Kapacitás',
    desc: 'Komatsu WA380 típusú rakodógép és modern betongyár biztosítja a hatékony termelést.',
  },
  {
    icon: '📍',
    title: 'Pásztói Telephely',
    desc: 'Telephely: 3060 Pásztó, HRSZ: 0169/186. Stratégiai elhelyezkedés az észak-magyarországi piacon.',
  },
]

export default function About() {
  return (
    <section
      id="about"
      style={{
        padding: '100px 24px',
        background: '#0f172a',
      }}
    >
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <span style={{
            color: '#00a6ed', fontSize: 13, fontWeight: 600,
            letterSpacing: 2, textTransform: 'uppercase',
          }}>
            Rólunk
          </span>
          <h2 style={{
            fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800,
            color: '#f8fafc', margin: '12px 0 16px', letterSpacing: '-1px',
          }}>
            UNI-CITY Betonelem Gyártó és{' '}
            <span style={{ color: '#feec00' }}>Kereskedelmi Kft.</span>
          </h2>
          <p style={{ color: '#64748b', maxWidth: 560, margin: '0 auto', lineHeight: 1.7, fontSize: 16 }}>
            Vállalatunk betonelem gyártással és kereskedelemmel foglalkozik.
            Pásztói telephelyünkön korszerű betongyárral és gépparkkal állunk ügyfeleink rendelkezésére.
          </p>
        </div>

        {/* Feature cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 24,
        }}>
          {features.map(f => (
            <div
              key={f.title}
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 16,
                padding: 28,
                transition: 'border-color 0.2s, transform 0.2s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'rgba(254,236,0,0.3)'
                e.currentTarget.style.transform = 'translateY(-4px)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              <div style={{ fontSize: 36, marginBottom: 16 }}>{f.icon}</div>
              <h3 style={{ color: '#f1f5f9', fontWeight: 700, fontSize: 18, margin: '0 0 10px' }}>{f.title}</h3>
              <p style={{ color: '#64748b', fontSize: 14, lineHeight: 1.7, margin: 0 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
