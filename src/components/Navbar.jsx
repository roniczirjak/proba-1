import { useState, useEffect } from 'react'

const links = [
  { label: 'Főoldal', href: '#home' },
  { label: 'Rólunk', href: '#about' },
  { label: 'Támogatások', href: '#grants' },
  { label: 'Helyszín', href: '#map' },
  { label: 'Kapcsolat', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: 'all 0.3s ease',
        background: scrolled ? 'rgba(10,15,26,0.97)' : 'transparent',
        borderBottom: scrolled ? '1px solid rgba(254,236,0,0.15)' : 'none',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
        {/* Logo */}
        <a href="#home" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 36, height: 36, background: '#feec00', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: '#111827', fontWeight: 900, fontSize: 14 }}>UC</span>
          </div>
          <span style={{ color: '#feec00', fontWeight: 700, fontSize: 18, letterSpacing: 1 }}>UNI-CITY</span>
          <span style={{ color: '#94a3b8', fontSize: 13, marginLeft: 2 }}>Kft.</span>
        </a>

        {/* Desktop links */}
        <ul style={{ display: 'flex', gap: 32, listStyle: 'none', margin: 0, padding: 0 }} className="desktop-nav">
          {links.map(l => (
            <li key={l.href}>
              <a
                href={l.href}
                style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: 14, fontWeight: 500, transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = '#feec00'}
                onMouseLeave={e => e.target.style.color = '#cbd5e1'}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'none', flexDirection: 'column', gap: 5, padding: 4 }}
          className="hamburger"
        >
          <span style={{ display: 'block', width: 24, height: 2, background: '#feec00', borderRadius: 2 }} />
          <span style={{ display: 'block', width: 24, height: 2, background: '#feec00', borderRadius: 2 }} />
          <span style={{ display: 'block', width: 24, height: 2, background: '#feec00', borderRadius: 2 }} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{ background: 'rgba(10,15,26,0.98)', borderTop: '1px solid rgba(254,236,0,0.15)', padding: '16px 24px' }}>
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              style={{ display: 'block', color: '#cbd5e1', textDecoration: 'none', padding: '10px 0', fontSize: 15, borderBottom: '1px solid rgba(255,255,255,0.05)' }}
            >
              {l.label}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>
    </nav>
  )
}
