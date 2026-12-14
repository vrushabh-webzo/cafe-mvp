import { useEffect, useRef } from 'react'
import { Armchair, Coffee, Leaf, Zap } from 'lucide-react'
import { gsap } from '../../lib/gsap'
import { WHY_CHOOSE_US } from '../../data/home'
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery'
import { SplitText } from '../ui/SplitText'
import { TiltCard } from '../ui/TiltCard'
import { Reveal } from '../ui/Reveal'

const ICONS = {
  Leaf,
  Zap,
  Armchair,
  Coffee,
}

export function WhyChooseUsSection() {
  const wrapperRef = useRef(null)
  const bgLayerRef = useRef(null)
  const reducedMotion = usePrefersReducedMotion()

  // Smooth background shift (cream -> matcha-light) animating opacity only
  useEffect(() => {
    const wrapper = wrapperRef.current
    const bgLayer = bgLayerRef.current
    if (!wrapper || !bgLayer || reducedMotion) return undefined

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgLayer,
        { opacity: 0 },
        {
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapper,
            start: 'top 85%',
            end: 'top 30%',
            scrub: true,
          },
        }
      )
    }, wrapper)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <div ref={wrapperRef} className="relative overflow-hidden">
      {/* Matcha-light tint layer for opacity-only background transition */}
      <div
        ref={bgLayerRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-matcha-light ${
          reducedMotion ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Wavy SVG divider */}
      <div aria-hidden="true" className="relative z-10 w-full leading-none text-cream">
        <svg
          viewBox="0 0 1440 84"
          preserveAspectRatio="none"
          className="block h-10 w-full sm:h-16"
        >
          <path
            fill="currentColor"
            d="M0,0 L1440,0 L1440,36 C1260,82 1080,10 860,44 C640,78 460,8 240,42 C120,60 40,48 0,34 Z"
          />
        </svg>
      </div>

      <section className="relative z-10 mx-auto max-w-7xl px-5 pb-24 pt-12 sm:px-8 lg:pb-32 lg:pt-16">
        <div className="max-w-2xl">
          <SplitText
            text="Why mornings feel calmer here."
            as="h2"
            className="font-display text-fluid-h1 font-medium text-ink"
          />
          <p className="mt-4 text-fluid-body text-ink/75">
            Thoughtful sourcing, unhurried hospitality, and a warm space built for your daily
            ritual.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = ICONS[item.icon] || Coffee
            return (
              <Reveal key={item.id} delay={idx * 0.08}>
                <TiltCard className="group h-full rounded-card bg-cream/90 p-7 shadow-card">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-matcha-light text-matcha transition-transform duration-300 ease-out group-hover:-rotate-6 group-hover:scale-110">
                    <Icon className="h-6 w-6" strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-medium text-ink">{item.title}</h3>
                  <p className="mt-2.5 text-fluid-sm text-ink/75">{item.description}</p>
                </TiltCard>
              </Reveal>
            )
          })}
        </div>
      </section>
    </div>
  )
}
