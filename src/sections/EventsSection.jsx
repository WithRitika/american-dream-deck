// EventsSection.jsx
// Same tab pattern again. Good pattern recognition for the interview:
// "I used the same controlled state pattern across Retail, Attractions, and Events."

import { useState } from 'react'
import { EVENTS } from '../utils/data'

const EventsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const current = EVENTS[activeIndex]

  return (
    <section className="deck-section" style={{ background: '#0a0a0a' }}>
      <p className="eyebrow">06 — Events Platform</p>

      <h2>
        A Global Stage for <span className="gold">Every Ambition</span>
      </h2>

      <div className="tab-bar" style={{ marginTop: '20px' }}>
        {EVENTS.map((event, index) => (
          <button
            key={event.id}
            className={`tab-btn ${activeIndex === index ? 'active' : ''}`}
            onClick={() => setActiveIndex(index)}
          >
            {event.icon} {event.name}
          </button>
        ))}
      </div>

      <div className="two-col" key={current.id} style={{ animation: 'fadeIn 0.4s ease' }}>
        {/* Left: description + venues */}
        <div className="detail-card">
          <h3>{current.name}</h3>
          <p style={{ margin: '12px 0' }}>{current.desc}</p>

          <div style={{ marginTop: '16px' }}>
            <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '10px' }}>
              Available Venues
            </div>
            {current.venues.map((venue) => (
              <div key={venue} style={{ fontSize: '13px', color: 'rgba(255,255,255,0.55)', marginBottom: '6px' }}>
                — {venue}
              </div>
            ))}
          </div>

          <div style={{ marginTop: '16px' }}>
            <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', letterSpacing: '2px', textTransform: 'uppercase' }}>
              Max Capacity:&nbsp;
            </span>
            <span className="gold" style={{ fontWeight: 600 }}>{current.capacity} guests</span>
          </div>
        </div>

        {/* Right: recent examples + CTA */}
        <div>
          <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '12px' }}>
            Recent Events
          </div>
          {current.recent.map((name, i) => (
            <div key={name} style={{ marginBottom: '10px', fontSize: '14px', color: 'rgba(255,255,255,0.55)' }}>
              <span className="gold">0{i + 1}.</span> {name}
            </div>
          ))}
          <button className="btn-gold">Book a Venue</button>
        </div>
      </div>
    </section>
  )
}

export default EventsSection