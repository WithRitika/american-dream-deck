// RetailSection.jsx
// Three retail zones — clicking a tab updates the detail panel.
// This demonstrates controlled state: the tab index lives in this component
// and is passed down to the UI.

import { useState, useEffect } from 'react'
import { RETAIL_ZONES } from '../utils/data'

const RetailSection = ({ isActive }) => {
  const [visible, setVisible] = useState(false)
  // Which zone tab is selected? Default to first one (index 0)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (!isActive) return
    const timer = setTimeout(() => setVisible(true), 200)
    return () => clearTimeout(timer)
  }, [isActive])

  // The currently selected zone object
  const activeZone = RETAIL_ZONES[activeIndex]

  return (
    <section className="deck-section" style={{ background: '#0d0d0d' }}>
      <p className="eyebrow">03 — Retail</p>

      <h2 style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.6s ease' }}>
        500+ Stores. <span className="gold">One Ecosystem.</span>
      </h2>

      {/* Tab buttons — one per zone */}
      <div className="tab-bar" style={{ marginTop: '24px' }}>
        {RETAIL_ZONES.map((zone, index) => (
          <button
            key={zone.id}
            className={`tab-btn ${activeIndex === index ? 'active' : ''}`}
            onClick={() => setActiveIndex(index)}
          >
            {zone.name}
          </button>
        ))}
      </div>

      {/* Detail panel — updates when tab changes */}
      {/* key={activeZone.id} forces React to re-mount this div
          on tab change, which replays the fade-in animation */}
      <div
        className="detail-card"
        key={activeZone.id}
        style={{ animation: 'fadeIn 0.4s ease' }}
      >
        <p className="eyebrow" style={{ marginBottom: '8px' }}>{activeZone.tag}</p>
        <h3>{activeZone.name}</h3>
        <p style={{ margin: '12px 0' }}>{activeZone.desc}</p>

        <div style={{ display: 'flex', gap: '32px', marginTop: '16px' }}>
          <div>
            <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', letterSpacing: '2px', textTransform: 'uppercase' }}>Anchor Tenant</div>
            <div className="gold" style={{ marginTop: '4px', fontWeight: 600 }}>{activeZone.anchor}</div>
          </div>
          <div>
            <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', letterSpacing: '2px', textTransform: 'uppercase' }}>Zone Size</div>
            <div className="gold" style={{ marginTop: '4px', fontWeight: 600 }}>{activeZone.sqft}</div>
          </div>
        </div>

        <button className="btn-gold">Inquire About Leasing</button>
      </div>
    </section>
  )
}

// Add a simple fade-in keyframe for the detail card re-mount animation
const style = document.createElement('style')
style.textContent = `@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }`
document.head.appendChild(style)

export default RetailSection;