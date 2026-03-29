import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'

// Fix default marker icon issue with Vite
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
})

const PASZTO_COORDS = [47.9218, 19.7027]

export default function MapSection() {
  return (
    <section id="map" style={{ padding: '100px 24px', background: '#0f172a' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <span style={{ color: '#00a6ed', fontSize: 13, fontWeight: 600, letterSpacing: 2, textTransform: 'uppercase' }}>
            Telephely
          </span>
          <h2 style={{
            fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800,
            color: '#f8fafc', margin: '12px 0 16px', letterSpacing: '-1px',
          }}>
            Hol <span style={{ color: '#feec00' }}>találhat minket</span>
          </h2>
          <p style={{ color: '#64748b', fontSize: 15, lineHeight: 1.7 }}>
            3060 Pásztó, HRSZ: 0169/186 — Észak-Magyarország
          </p>
        </div>

        {/* Map */}
        <div style={{
          borderRadius: 20, overflow: 'hidden',
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
          height: 480,
        }}>
          <MapContainer
            center={PASZTO_COORDS}
            zoom={13}
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            />
            <Marker position={PASZTO_COORDS}>
              <Popup>
                <strong>UNI-CITY Kft.</strong><br />
                3060 Pásztó, HRSZ: 0169/186<br />
                Betonelem Gyártó és Kereskedelmi Kft.
              </Popup>
            </Marker>
          </MapContainer>
        </div>
      </div>
    </section>
  )
}
