export default function Footer() {
  return (
    <footer style={{
      background: '#0a0f1a',
      borderTop: '1px solid rgba(255,255,255,0.06)',
      padding: '40px 24px',
    }}>
      <div style={{
        maxWidth: 1100, margin: '0 auto',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: 24,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 32, height: 32, background: '#feec00', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: '#111827', fontWeight: 900, fontSize: 12 }}>UC</span>
          </div>
          <div>
            <div style={{ color: '#feec00', fontWeight: 700, fontSize: 15 }}>UNI-CITY Kft.</div>
            <div style={{ color: '#475569', fontSize: 12 }}>Betonelem Gyártás és Kereskedelem</div>
          </div>
        </div>

        <div style={{ color: '#475569', fontSize: 13 }}>
          © {new Date().getFullYear()} UNI-CITY Betonelem Gyártó és Kereskedelmi Kft. — Minden jog fenntartva.
        </div>

        <img
          src="/assets/szechenyi2020euJF.png"
          alt="Széchenyi 2020"
          style={{ height: 48, opacity: 0.75 }}
        />
      </div>
    </footer>
  )
}
