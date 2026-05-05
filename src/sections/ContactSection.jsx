// ContactSection.jsx
// Three audience tabs — each shows different copy and CTA.
// Uses useState for the active tab — same pattern as Retail/Attractions/Events.

import { useState } from 'react'
import { CONTACT_PATHS } from '../utils/data'

const ContactSection = () => {
  const [activeId, setActiveId] = useState('tenant')

  // Find the selected path object by id
  const activePath = CONTACT_PATHS.find((p) => p.id === activeId)

  return (
    <section className="deck-section" style={{ background: '#080808' }}>
      <p className="eyebrow">08 — Let's Talk</p>

      <h2>
        Your Opportunity <span className="gold">Starts Here</span>
      </h2>

      {/* Audience selector */}
      <div className="tab-bar" style={{ marginTop: '20px' }}>
        {CONTACT_PATHS.map((path) => (
          <button
            key={path.id}
            className={`tab-btn ${activeId === path.id ? 'active' : ''}`}
            onClick={() => setActiveId(path.id)}
          >
            {path.icon} {path.label}
          </button>
        ))}
      </div>

      <div
        className="two-col"
        key={activeId}
        style={{ animation: 'fadeIn 0.4s ease' }}
      >
        {/* Left: description + form */}
        <div>
          <p style={{ marginBottom: '20px' }}>{activePath.desc}</p>

          <input className="form-field" placeholder="Your Name" />
          <input className="form-field" placeholder="Company / Brand" />
          <input className="form-field" placeholder="Email Address" />
          <textarea
            className="form-field"
            placeholder="Tell us about your interest..."
            rows={3}
            style={{ resize: 'vertical' }}
          />

          <button className="btn-gold">{activePath.cta}</button>
        </div>

        {/* Right: contact info */}
        <div>
          <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '12px' }}>
            Direct Contact
          </div>
          <div style={{ fontSize: '14px', color: '#c9a84c', marginBottom: '24px' }}>
            {activePath.email}
          </div>

          <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '8px' }}>
            Response Time
          </div>
          <div style={{ fontSize: '48px', fontWeight: 700, color: '#c9a84c', lineHeight: 1 }}>24h</div>
          <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.35)', marginTop: '8px' }}>
            Every inquiry answered within one business day.
          </div>

          <div style={{ marginTop: '32px', padding: '16px', border: '1px solid #222', fontSize: '13px', color: 'rgba(255,255,255,0.35)', fontStyle: 'italic', lineHeight: 1.6 }}>
            "The most exciting retail canvas in the country. We knew immediately this was the right flagship location."
            <div style={{ color: '#c9a84c', marginTop: '8px', fontStyle: 'normal', fontSize: '11px', letterSpacing: '1px' }}>
              — Global Brand Director, Luxury Tenant
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection;