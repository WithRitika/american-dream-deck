// AttractionsSection.jsx
// Four major attractions shown via tabs.
// activeIndex controls which attraction detail is displayed.
// Same controlled state pattern as RetailSection and EventsSection.

import { useState } from 'react'
import { ATTRACTIONS } from '../utils/data'

const AttractionsSection = () => {
  // Tracks which tab is selected — default is first attraction (index 0)
  const [activeIndex, setActiveIndex] = useState(0)

  // The currently selected attraction object from the data array
  const current = ATTRACTIONS[activeIndex]

  return (
    <section className="deck-section" style={{ background: '#0d0d0d' }}>
      <p className="eyebrow">05 — Attractions & Entertainment</p>

      <h2>
        Not Just a Mall. <span className="gold">A Universe.</span>
      </h2>

      {/* Tab bar — one button per attraction */}
      <div className="tab-bar" style={{ marginTop: '20px' }}>
        {ATTRACTIONS.map((attraction, index) => (
          <button
            key={attraction.id}
            className={`tab-btn ${activeIndex === index ? 'active' : ''}`}
            onClick={() => setActiveIndex(index)}
          >
            {attraction.icon} {attraction.name}
          </button>
        ))}
      </div>

      {/* Detail card — key prop forces re-mount on tab change
          so the fade-in animation replays each time */}
      <div
        className="detail-card"
        key={current.id}
        style={{ animation: 'fadeIn 0.4s ease' }}
      >
        <p className="eyebrow" style={{ marginBottom: '8px' }}>{current.category}</p>
        <h3 style={{ fontSize: '22px' }}>{current.name}</h3>
        <p style={{ margin: '12px 0' }}>{current.desc}</p>

        {/* Key stats row */}
        <div style={{ display: 'flex', gap: '32px', marginTop: '20px' }}>
          {current.stats.map((s) => (
            <div key={s.label}>
              <div className="gold" style={{ fontSize: '28px', fontWeight: 700 }}>
                {s.value}
              </div>
              <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', marginTop: '4px', letterSpacing: '1px', textTransform: 'uppercase' }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AttractionsSection