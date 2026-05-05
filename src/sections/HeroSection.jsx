// HeroSection.jsx
// The opening slide. Full screen, bold headline, quick stats.
// Goal: communicate scale within the first 5 seconds.

import { useEffect, useState } from 'react'

// We define HERO_QUICK_STATS right here since it's only used in Hero
const HERO_QUICK_STATS_DATA = [
  { value: '3M',   label: 'Square Feet'     },
  { value: '40M+', label: 'Annual Visitors'  },
  { value: '500+', label: 'Retail Stores'    },
  { value: '$5B',  label: 'Development Cost' },
]

const HeroSection = () => {
  // Controls whether content has faded in
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Small delay so fonts load before we show content
    const timer = setTimeout(() => setVisible(true), 200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section
      className="deck-section"
      style={{ background: '#080808', justifyContent: 'center', alignItems: 'flex-start' }}
    >
      {/* Eyebrow label */}
      <p
        className="eyebrow"
        style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.6s ease 0.2s' }}
      >
        East Rutherford, New Jersey
      </p>

      {/* Main headline */}
      <h1
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(24px)',
          transition: 'all 0.8s ease 0.4s',
        }}
      >
        Where the World
        <br />
        <span className="gold">Comes to Dream</span>
      </h1>

      {/* Sub copy */}
      <p
        style={{
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.8s ease 0.6s',
        }}
      >
        3 million sq ft. 40 million visitors annually. The Western Hemisphere's
        most ambitious retail and entertainment destination.
      </p>

      {/* CTA buttons */}
      <div style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.8s ease 0.8s' }}>
        <button className="btn-gold">Explore the Opportunity</button>
        <button className="btn-outline">Watch the Story</button>
      </div>

      {/* Quick stats bar at the bottom */}
      <div className="stats-bar">
        {HERO_QUICK_STATS_DATA.map((stat) => (
          <div key={stat.label} className="stats-bar-item">
            <div className="value">{stat.value}</div>
            <div className="label">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
};

export default HeroSection;