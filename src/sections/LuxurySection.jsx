// LuxurySection.jsx
// Clean editorial layout — large headline, brand grid.
// No state needed here — purely presentational.

import { LUXURY_BRANDS } from '../utils/data'

const LuxurySection = () => {
  return (
    <section
      className="deck-section"
      style={{ background: '#080808', alignItems: 'center', textAlign: 'center' }}
    >
      <p className="eyebrow" style={{ letterSpacing: '5px' }}>Luxury Wing</p>

      <h2 style={{ fontSize: 'clamp(36px, 6vw, 70px)', maxWidth: '700px' }}>
        Elevated. <span className="gold">Exclusive.</span> Uncompromising.
      </h2>

      <p style={{ textAlign: 'center' }}>
        The only dedicated luxury corridor in the NYC metro outside Manhattan.
        Private client suites. Curated tenant mix. Elevated finishes throughout.
      </p>

      {/* Brand grid — just mapping over an array of strings */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '12px',
        marginTop: '32px',
        maxWidth: '700px',
        width: '100%',
      }}>
        {LUXURY_BRANDS.map((brand) => (
          <div
            key={brand}
            style={{
              border: '1px solid #333',
              padding: '14px',
              textAlign: 'center',
              fontSize: '13px',
              color: 'rgba(255,255,255,0.5)',
            }}
          >
            {brand}
          </div>
        ))}
      </div>

      <button className="btn-gold">Luxury Leasing Inquiry</button>
    </section>
  )
}

export default LuxurySection;