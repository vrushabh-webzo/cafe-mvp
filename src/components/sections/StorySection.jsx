import { useEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { STORY_CONTENT } from '../../data/home'
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery'
import { SplitText } from '../ui/SplitText'
import { Counter } from '../ui/Counter'
import { SkeletonImage } from '../ui/SkeletonImage'

export function StorySection() {
  const sectionRef = useRef(null)
  const photoOneRef = useRef(null)
  const photoTwoRef = useRef(null)
  const paragraphRef = useRef(null)
  const reducedMotion = usePrefersReducedMotion()

  const words = STORY_CONTENT.paragraph.split(' ')

  useEffect(() => {
    const section = sectionRef.current
    if (!section || reducedMotion) return undefined

    const ctx = gsap.context(() => {
      if (photoOneRef.current) {
        gsap.to(photoOneRef.current, {
          y: -48,
          rotation: -3,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        })
      }

      if (photoTwoRef.current) {
        gsap.to(photoTwoRef.current, {
          y: 36,
          rotation: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        })
      }

      if (paragraphRef.current) {
        const wordEls = paragraphRef.current.querySelectorAll('[data-story-word]')
        gsap.fromTo(
          wordEls,
          { opacity: 0.2 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: 'none',
            scrollTrigger: {
              trigger: paragraphRef.current,
              start: 'top 80%',
              end: 'bottom 45%',
              scrub: true,
            },
          }
        )
      }
    }, section)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section ref={sectionRef} className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
        {/* Overlapping tilted photos */}
        <div className="relative mx-auto flex w-full max-w-md items-center justify-center py-6 lg:col-span-5 lg:max-w-none">
          <div
            ref={photoOneRef}
            className="relative z-10 w-[72%] -rotate-2 overflow-hidden rounded-card-lg shadow-elevated"
          >
            <SkeletonImage
              src={STORY_CONTENT.photos[0].src}
              alt={STORY_CONTENT.photos[0].alt}
              aspectClass="aspect-[4/5]"
            />
          </div>
          <div
            ref={photoTwoRef}
            className="relative -ml-20 mt-28 w-[56%] rotate-3 overflow-hidden rounded-card bg-cream p-2 shadow-elevated"
          >
            <SkeletonImage
              src={STORY_CONTENT.photos[1].src}
              alt={STORY_CONTENT.photos[1].alt}
              aspectClass="aspect-[4/5]"
              className="rounded-card-sm"
            />
          </div>
        </div>

        {/* Copy, word scrub & counters */}
        <div className="lg:col-span-7">
          <SplitText
            text={STORY_CONTENT.heading}
            as="h2"
            className="font-display text-fluid-h1 font-medium text-ink"
          />

          <p
            ref={paragraphRef}
            className="mt-7 text-lg leading-relaxed text-ink sm:text-xl"
          >
            {words.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                data-story-word
                className={reducedMotion ? 'opacity-100' : 'opacity-20'}
              >
                {word}
                {idx < words.length - 1 ? ' ' : ''}
              </span>
            ))}
          </p>

          {/* Small tags */}
          <div className="mt-7 flex flex-wrap gap-2.5">
            {STORY_CONTENT.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-matcha-light/80 px-4 py-1.5 text-sm font-medium text-ink"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Animated counters */}
          <div className="mt-12 grid grid-cols-3 gap-6 rounded-card bg-white/60 p-6 shadow-soft sm:p-8">
            {STORY_CONTENT.stats.map((stat) => (
              <div key={stat.label}>
                <Counter
                  end={stat.value}
                  suffix={stat.suffix}
                  className="font-display text-3xl font-semibold text-matcha sm:text-4xl"
                />
                <p className="mt-1 text-xs font-medium text-ink/70 sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
