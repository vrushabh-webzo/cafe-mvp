import { useRef, useState } from 'react'
import { useMediaQuery, usePrefersReducedMotion } from '../../hooks/useMediaQuery'

export function TiltCard({ children, className = '', maxTilt = 7 }) {
  const cardRef = useRef(null)
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 })
  const reducedMotion = usePrefersReducedMotion()
  const isTouch = useMediaQuery('(pointer: coarse)')

  const interactive = !reducedMotion && !isTouch

  const handlePointerMove = (event) => {
    if (!interactive || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width
    const py = (event.clientY - rect.top) / rect.height

    const rotateX = ((0.5 - py) * maxTilt * 2).toFixed(2)
    const rotateY = ((px - 0.5) * maxTilt * 2).toFixed(2)

    cardRef.current.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.015, 1.015, 1)`
    setGlare({ x: px * 100, y: py * 100, opacity: 0.35 })
  }

  const handlePointerLeave = () => {
    if (!interactive || !cardRef.current) return
    cardRef.current.style.transform =
      'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
    setGlare((prev) => ({ ...prev, opacity: 0 }))
  }

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transition: interactive ? 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)' : undefined,
        willChange: interactive ? 'transform' : undefined,
      }}
      className={`relative overflow-hidden ${className}`}
    >
      {interactive && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: glare.opacity,
            background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.65), transparent 60%)`,
          }}
        />
      )}
      {children}
    </div>
  )
}
