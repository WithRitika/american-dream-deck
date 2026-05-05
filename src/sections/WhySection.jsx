// WhySection.jsx
// Six animated stat cards that count up when this section becomes active.
// The isActive prop from App.jsx triggers the animations.

import { useState, useEffect, useRef } from 'react'
import { WHY_STATS } from '../utils/data'
import { startCountUp } from '../utils/countUp'

// StatCard is a small component used only inside this file.
// It handles ONE animated number.
const StatCard = ({ stat, isActive }) => {
  const [count, setCount] = useState(0)
  // useRef as a flag — has this card's animation started?
  const hasStarted = useRef(false)

  useEffect(() => {
    // Only start if the section is visible AND we haven't started yet
    if (!isActive || hasStarted.current) return
    hasStarted.current = true

    const cancel = startCountUp(stat.numericValue, 2000, setCount)
    // setCount is passed directly — React's setter functions are stable,
    // so this is safe to pass as a callback

    return cancel // cleanup cancels the animation if component unmounts
  }, [isActive, stat.numericValue])

  return (
    <div className="stat-card">
      <div className="stat-number">
        {count}{stat.suffix}
      </div>
      <div className="stat-label">{stat.label}</div>
      <div className="stat-desc">{stat.desc}</div>
    </div>
  )
}

const WhySection = ({ isActive }) => {
  return (
    <section className="deck-section" style={{ background: '#0a0a0a' }}>
      <p className="eyebrow">02 — Why American Dream</p>

      <h2>
        A Property That <span className="gold">Defies Category</span>
      </h2>

      <p>
        American Dream isn't competing with other malls.
        It's in a category it invented for itself.
      </p>

      {/* Grid of 6 stat cards */}
      <div className="stats-grid">
        {WHY_STATS.map((stat) => (
          <StatCard key={stat.label} stat={stat} isActive={isActive} />
        ))}
      </div>
    </section>
  )
}

export default WhySection