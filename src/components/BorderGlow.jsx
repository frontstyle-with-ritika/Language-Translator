import { useRef, useCallback, useEffect } from 'react'
import './BorderGlow.css'

function BorderGlow({
  children,
  glowColor = "40 80 88",
  borderRadius = 16,
  glowRadius = 40,
  glowIntensity = 1,
  className = "",
}) {
  const cardRef = useRef(null)

  const updateGlow = useCallback((e) => {
    const card = cardRef.current
    if (!card) return

    const rect = card.getBoundingClientRect()
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top

    const edgeLeft   = mouseX
    const edgeRight  = rect.width - mouseX
    const edgeTop    = mouseY
    const edgeBottom = rect.height - mouseY

    const minEdge = Math.min(edgeLeft, edgeRight, edgeTop, edgeBottom)
    const proximity = Math.max(0, 1 - minEdge / glowRadius)

    const angle = Math.atan2(
      mouseY - rect.height / 2,
      mouseX - rect.width / 2
    ) * (180 / Math.PI) + 90

    card.style.setProperty('--edge-proximity', proximity)
    card.style.setProperty('--cursor-angle', `${angle}deg`)
    card.style.setProperty('--edge-proximity-x', `${(mouseX / rect.width) * 100}%`)
    card.style.setProperty('--edge-proximity-y', `${(mouseY / rect.height) * 100}%`)
    card.style.setProperty('--glow-color', `hsl(${glowColor} / ${60 * glowIntensity}%)`)
    card.style.setProperty('--glow-color-60', `hsl(${glowColor} / ${30 * glowIntensity}%)`)
    card.style.setProperty('--border-radius', `${borderRadius}px`)
  }, [glowColor, glowRadius, glowIntensity, borderRadius])

  const resetGlow = useCallback(() => {
    const card = cardRef.current
    if (!card) return
    card.style.setProperty('--edge-proximity', '0')
  }, [])

  useEffect(() => {
    const card = cardRef.current
    if (!card) return
    card.style.setProperty('--border-radius', `${borderRadius}px`)
  }, [borderRadius])

  return (
    <div
      ref={cardRef}
      className={`border-glow-card ${className}`}
      onMouseMove={updateGlow}
      onMouseLeave={resetGlow}
    >
      {children}
    </div>
  )
}

export default BorderGlow