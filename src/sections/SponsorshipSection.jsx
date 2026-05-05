// SponsorshipSection.jsx
// Three tier cards. The featured one has a gold border.
// No state needed — static content with conditional styling.

import { SPONSORSHIP_TIERS } from '../utils/data'

const SponsorshipSection = () => {
  return (
    <section className="deck-section" style={{ background: '#0d0d0d' }}>
      <p className="eyebrow">07 — Sponsorship</p>

      <h2>
        Your Brand, <span className="gold">40 Million Witnesses</span>
      </h2>

      <p>
        The most commercially engaged consumer base in the Northeast.
        Median household income: $98K. 62% aged 18–44.
      </p>

      <div className="tiers-grid">
        {SPONSORSHIP_TIERS.map((tier) => (
          // featured prop drives the CSS class — one class name change
          // switches the border from grey to gold
          <div
            key={tier.name}
            className={`tier-card ${tier.featured ? 'featured' : ''}`}
          >
            <div style={{ fontSize: '11px', color: '#c9a84c', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '6px' }}>
              {tier.label}
            </div>
            <h3>{tier.name}</h3>
            <div className="gold" style={{ marginBottom: '16px', marginTop: '4px' }}>
              {tier.price}
            </div>

            <ul style={{ listStyle: 'none' }}>
              {tier.features.map((feature) => (
                <li key={feature} style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', marginBottom: '8px', paddingLeft: '12px', position: 'relative' }}>
                  {/* Gold dot bullet */}
                  <span style={{ position: 'absolute', left: 0, color: '#c9a84c' }}>·</span>
                  {feature}
                </li>
              ))}
            </ul>

            <button className={tier.featured ? 'btn-gold' : 'btn-outline'} style={{ marginTop: '16px', display: 'block', width: '100%' }}>
              Start a Conversation
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default SponsorshipSection