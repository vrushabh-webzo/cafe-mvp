import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from '../../lib/gsap'
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery'
import { Reveal } from '../ui/Reveal'
import { SkeletonImage } from '../ui/SkeletonImage'

export function AboutSection() {
  const frameRef = useRef(null)
  const reduced = usePrefersReducedMotion()

  // Clip-path wipe reveal for the interior photo
  useEffect(() => {
    const el = frameRef.current
    if (!el || reduced) return undefined
    const ctx = gsap.context(() => {
      gsap.fromTo(el, { clipPath: 'inset(0 100% 0 0 round 28px)' }, {
        clipPath: 'inset(0 0% 0 0 round 28px)', duration: 1.1, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%' },
      })
    }, el)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section id="about" className="px-5 py-16 sm:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
        <div ref={frameRef} className="group aspect-[4/3] overflow-hidden rounded-card-lg shadow-card transition-shadow duration-300 hover:shadow-elevated">
          <SkeletonImage src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80" alt="Cozy cafe interior with plants and warm lighting" className="h-full w-full" imgClassName="motion-safe:group-hover:scale-105" />
        </div>
        <Reveal>
          <p className="text-sm font-medium tracking-[0.14em] text-matcha-dark">ABOUT US</p>
          <h2 className="mt-3 text-fluid-h1 font-semibold text-ink">More Than a Café</h2>
          <p className="mt-5 text-fluid-body text-ink/75">
            We&rsquo;re a cozy café passionate about great coffee, delicious food and good vibes. Whether you&rsquo;re here to work, relax or catch up, you&rsquo;re always welcome.
          </p>
          <Link to="/about" className="mt-8 inline-flex rounded-full bg-matcha-dark px-6 py-3 text-sm font-medium text-cream transition hover:bg-ink">Our Story →</Link>
        </Reveal>
      </div>
    </section>
  )
}
