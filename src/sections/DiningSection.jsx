// DiningSection.jsx
// Simple list of restaurants with a Michelin badge on relevant ones.

import { RESTAURANTS } from '../utils/data'

const DiningSection = () => {
  return (
    <section className="deck-section" style={{ background: '#0a0a0a' }}>
      <p className="eyebrow">04 — Dining & Lifestyle</p>

      <h2>
        Where Guests Stay <span className="gold">For Hours</span>
      </h2>

      <p>100+ dining concepts. 6 celebrity chefs. Average check: $85.</p>

      <ul className="simple-list" style={{ maxWidth: '600px' }}>
        {RESTAURANTS.map((r) => (
          <li key={r.name}>
            <div>
              <span style={{ color: 'rgba(255,255,255,0.85)', marginRight: '10px' }}>
                {r.name}
              </span>
              {/* Conditional rendering — only show badge if michelin is true */}
              {r.michelin && (
                <span style={{
                  fontSize: '10px',
                  padding: '2px 8px',
                  border: '1px solid #c9a84c',
                  color: '#c9a84c',
                  letterSpacing: '1px',
                }}>
                  MICHELIN
                </span>
              )}
              <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)', marginTop: '2px' }}>
                {r.cuisine}
              </div>
            </div>
            <span style={{ color: '#c9a84c', fontSize: '13px' }}>★★★★</span>
          </li>
        ))}
      </ul>

      <button className="btn-outline" style={{ marginTop: '24px' }}>Explore F&B Leasing</button>
    </section>
  )
}

export default DiningSection;