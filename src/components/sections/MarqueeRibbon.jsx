import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../../lib/gsap'
import { MARQUEE_TOPICS } from '../../data/home'
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery'

export function MarqueeRibbon() {
  const containerRef = useRef(null)
  const trackRef = useRef(null)
  const reducedMotion = usePrefersReducedMotion()

  const items = [...MARQUEE_TOPICS, ...MARQUEE_TOPICS, ...MARQUEE_TOPICS, ...MARQUEE_TOPICS]

  useEffect(() => {
    const container = containerRef.current
    const track = trackRef.current
    if (!container || !track || reducedMotion) return undefined

    const ctx = gsap.context(() => {
      const loop = gsap.to(track, {
        xPercent: -50,
        duration: 24,
        ease: 'none',
        repeat: -1,
      })

      const clampSkew = gsap.utils.clamp(-8, 8)
      const setSkew = gsap.quickTo(track, 'skewX', { duration: 0.35, ease: 'power3.out' })

      ScrollTrigger.create({
        trigger: container,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const velocity = self.getVelocity()
          const factor = 1 + Math.min(2.5, Math.abs(velocity) / 600)
          loop.timeScale(velocity < 0 ? -factor : factor)
          setSkew(clampSkew(velocity / -220))
        },
      })
    }, container)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      ref={containerRef}
      aria-label="Cafe highlights"
      className="relative overflow-hidden py-8 sm:py-12"
    >
      <div className="-mx-4 -rotate-1 bg-matcha py-4 text-cream shadow-card sm:py-5">
        <div
          ref={trackRef}
          className={`flex w-max items-center gap-8 whitespace-nowrap will-change-transform ${
            reducedMotion ? 'mx-auto flex-wrap justify-center px-6' : ''
          }`}
        >
          {(reducedMotion ? MARQUEE_TOPICS : items).map((topic, idx) => (
            <span key={`${topic}-${idx}`} className="inline-flex items-center gap-8">
              <span className="font-display text-2xl font-medium tracking-tight sm:text-3xl md:text-4xl">
                {topic}
              </span>
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-apricot" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
