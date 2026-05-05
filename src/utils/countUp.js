// src/utils/countUp.js
// Animates a number from 0 to a target using requestAnimationFrame.
// Pure JavaScript — no React, no DOM. Just logic.

function startCountUp(targetValue, durationMs, onTick) {
  const startTime = performance.now()
  let frameId

  function tick(now) {
    // How far through the animation are we? (0.0 to 1.0)
    const progress = Math.min((now - startTime) / durationMs, 1)

    // Ease-out cubic: fast at start, slow at end
    // Formula: 1 - (1 - progress)^3
    const eased = 1 - Math.pow(1 - progress, 3)

    // Call back with the current number
    onTick(Math.floor(targetValue * eased))

    if (progress < 1) {
      // Keep going
      frameId = requestAnimationFrame(tick)
    } else {
      // Done — make sure we land exactly on the target
      onTick(targetValue)
    }
  }

  frameId = requestAnimationFrame(tick)

  // Return a cancel function for useEffect cleanup
  return () => cancelAnimationFrame(frameId)
}

export { startCountUp }