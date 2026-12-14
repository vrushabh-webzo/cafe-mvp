import { useEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery'

export function ScrollProgress() {
  const barRef = useRef(null)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const bar = barRef.current
    if (!bar || reducedMotion) return undefined

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.15,
          },
        }
      )
    })

    return () => ctx.revert()
  }, [reducedMotion])

  if (reducedMotion) return null

  return (
    <div
      aria-hidden="true"
      ref={barRef}
      className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-[2px] origin-left scale-x-0 bg-apricot"
    />
  )
}
