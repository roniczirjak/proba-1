import { useState } from 'react'

const grants = [
  {
    id: 1,
    title: 'Forgóeszköz finanszírozás az UNI-CITY Kft.-nél',
    badge: 'GINOP-8.3.5-18 B',
    badgeColor: '#00a6ed',
    amount: '149,9 Millió Ft',
    image: '/assets/UNI-CITY_2.jpg',
    details: [
      { label: 'Az adós neve', value: 'UNI-CITY Betonelem Gyártó és Kereskedelmi Korlátolt Felelősségű Társaság' },
      { label: 'A visszatérítendő hitel összege', value: '149,9 Millió Forint' },
      { label: 'A Hitelprogram célja', value: 'A mikro-, kis- és középvállalkozások likvid működésének zavartalan biztosításához szükséges készlet beszerzések, illetve működési költségek finanszírozása.' },
      { label: 'A Hitelprogram azonosító jele', value: 'GINOP-8.3.5-18 B Hitelprogram' },
    ],
  },
  {
    id: 2,
    title: 'Termelési kapacitás bővítése az UNI-CITY Kft.-nél',
    badge: 'GINOP-1.2.1-16',
    badgeColor: '#feec00',
    amount: '123 782 000 Ft',
    image: '/assets/ginop_unicity_img.jpg',
    details: [
      { label: 'A kedvezményezett neve', value: 'UNI-CITY Betonelem Gyártó és Kereskedelmi Korlátolt Felelősségű Társaság' },
      { label: 'A projekt címe', value: 'Termelési kapacitás bővítése az UNI-CITY Kft.-nél' },
      { label: 'A szerződött támogatás összege', value: '123 782 000 Ft' },
      { label: 'A támogatás mértéke', value: '50%' },
      { label: 'A projekt tartalma', value: 'Telephely létesítése betonüzemmel Pásztón (3060 Pásztó, HRSZ: 0169/186) 1 db betongyár és 1 db Komatsu WA380 típusú rakodógép beszerzésével.' },
      { label: 'A projekt befejezési dátuma', value: '2019.05.06.' },
      { label: 'Projekt azonosító száma', value: 'GINOP-1.2.1-16-2017-00951' },
    ],
  },
]

function GrantCard({ grant }) {
  const [open, setOpen] = useState(false)

  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(255,255,255,0.08)',
      borderRadius: 16,
      overflow: 'hidden',
      transition: 'border-color 0.2s',
      borderColor: open ? 'rgba(254,236,0,0.25)' : 'rgba(255,255,255,0.08)',
    }}>
      {/* Header row */}
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%', background: 'none', border: 'none',
          cursor: 'pointer', textAlign: 'left',
          padding: '24px 28px', display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', gap: 16,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <span style={{
            background: grant.badgeColor === '#feec00' ? 'rgba(254,236,0,0.15)' : 'rgba(0,166,237,0.15)',
            color: grant.badgeColor,
            border: `1px solid ${grant.badgeColor}40`,
            borderRadius: 100, padding: '4px 12px',
            fontSize: 11, fontWeight: 700, letterSpacing: 1, whiteSpace: 'nowrap',
          }}>
            {grant.badge}
          </span>
          <div>
            <div style={{ color: '#f1f5f9', fontWeight: 600, fontSize: 16, lineHeight: 1.4 }}>{grant.title}</div>
            <div style={{ color: '#feec00', fontSize: 13, fontWeight: 700, marginTop: 4 }}>{grant.amount}</div>
          </div>
        </div>
        <span style={{
          color: '#64748b', fontSize: 20, flexShrink: 0,
          transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
          transition: 'transform 0.3s',
        }}>
          ▾
        </span>
      </button>

      {/* Expandable content */}
      {open && (
        <div style={{ padding: '0 28px 28px' }}>
          <img
            src={grant.image}
            alt={grant.title}
            style={{ width: '100%', borderRadius: 10, marginBottom: 24, maxHeight: 320, objectFit: 'cover' }}
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {grant.details.map(d => (
              <div key={d.label} style={{
                background: 'rgba(255,255,255,0.03)',
                borderRadius: 8, padding: '12px 16px',
                borderLeft: `3px solid ${grant.badgeColor}`,
              }}>
                <div style={{ color: '#64748b', fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4 }}>{d.label}</div>
                <div style={{ color: '#e2e8f0', fontSize: 14, lineHeight: 1.6 }}>{d.value}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default function Grants() {
  return (
    <section id="grants" style={{ padding: '100px 24px', background: '#111827' }}>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <span style={{ color: '#feec00', fontSize: 13, fontWeight: 600, letterSpacing: 2, textTransform: 'uppercase' }}>
            EU Finanszírozás
          </span>
          <h2 style={{
            fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800,
            color: '#f8fafc', margin: '12px 0 16px', letterSpacing: '-1px',
          }}>
            Elnyert <span style={{ color: '#feec00' }}>Támogatásaink</span>
          </h2>
          <p style={{ color: '#64748b', maxWidth: 500, margin: '0 auto', lineHeight: 1.7, fontSize: 15 }}>
            Az Európai Unió és a magyar állam támogatásával megvalósult fejlesztéseink.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {grants.map(g => <GrantCard key={g.id} grant={g} />)}
        </div>

        {/* Széchenyi logo */}
        <div style={{ textAlign: 'center', marginTop: 48 }}>
          <img
            src="/assets/szechenyi2020euJF.png"
            alt="Széchenyi 2020"
            style={{ maxWidth: 280, width: '100%', opacity: 0.9 }}
          />
        </div>
      </div>
    </section>
  )
}
