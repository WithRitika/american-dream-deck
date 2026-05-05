// App.jsx
// The root. Handles:
// 1. Scroll tracking — which section is active?
// 2. Nav dots on the right
// 3. Progress bar at the bottom
// 4. Section counter bottom-left
// 5. Passes isActive to each section

import { useState, useEffect, useRef } from 'react'
import { NAV_SECTIONS } from './utils/data'

import HeroSection        from './sections/HeroSection'
import WhySection         from './sections/WhySection'
import RetailSection      from './sections/RetailSection'
import DiningSection      from './sections/DiningSection'
import LuxurySection      from './sections/LuxurySection'
import AttractionsSection from './sections/AttractionsSection'
import EventsSection      from './sections/EventsSection'
import SponsorshipSection from './sections/SponsorshipSection'
import ContactSection     from './sections/ContactSection'

const App = () => {
  // Which section index (0–8) is snapped into view right now?
  const [activeIndex, setActiveIndex] = useState(0)

  // Direct reference to the scroll container DOM element
  const containerRef = useRef(null)

  const total = NAV_SECTIONS.length // 9

  // ── Track which section is active ───────────────────
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleScroll = () => {
      // scrollTop = how many px we've scrolled from the top
      // clientHeight = height of the visible area (= 100vh)
      // Dividing gives us the section index as a float
      // Math.round snaps it to the nearest whole number
      const index = Math.round(container.scrollTop / container.clientHeight)
      setActiveIndex(Math.min(index, total - 1))
    }

    container.addEventListener('scroll', handleScroll, { passive: true })
    return () => container.removeEventListener('scroll', handleScroll)
  }, [total])

  // ── Scroll to a section when nav dot is clicked ─────
  const goToSection = (index) => {
    const container = containerRef.current
    if (!container) return
    container.scrollTo({
      top: index * container.clientHeight,
      behavior: 'smooth',
    })
  }

  return (
    <>
      {/* Right side dot navigation */}
      <div className="nav-dots">
        {NAV_SECTIONS.map((section, index) => (
          <button
            key={section.id}
            className={`nav-dot ${activeIndex === index ? 'active' : ''}`}
            onClick={() => goToSection(index)}
            title={section.label}
          />
        ))}
      </div>

      {/* Bottom progress bar */}
      <div
        className="progress-bar"
        style={{
          width: `${(activeIndex / (total - 1)) * 100}%`,
        }}
      />

      {/* Section counter — bottom left */}
      <div className="section-counter">
        {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </div>

      {/* Main snap scroll container */}
      <main ref={containerRef} className="deck-container">
        <HeroSection        isActive={activeIndex === 0} />
        <WhySection         isActive={activeIndex === 1} />
        <RetailSection      isActive={activeIndex === 2} />
        <DiningSection      isActive={activeIndex === 3} />
        <LuxurySection      isActive={activeIndex === 4} />
        <AttractionsSection isActive={activeIndex === 5} />
        <EventsSection      isActive={activeIndex === 6} />
        <SponsorshipSection isActive={activeIndex === 7} />
        <ContactSection     isActive={activeIndex === 8} />
      </main>
    </>
  )
}

export default App