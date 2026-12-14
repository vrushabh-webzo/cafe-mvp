import { useEffect, useRef } from 'react'
import { useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import { Play } from 'lucide-react'
import { gsap } from '../../lib/gsap'
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery'
import { HeroActionButton } from '../ui/HeroActionButton'
import { HandUnderline } from '../ui/HandUnderline'
import { SkeletonImage } from '../ui/SkeletonImage'

// Swap this for your own photo, e.g. '/images/hero-cup.png' in /public/images
const HERO_IMAGE =
  'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=1000&q=80'

export function HeroSection() {
  const sectionRef = useRef(null)
  const headlineRef = useRef(null)
  const preloaderDone = useSelector((state) => state.ui.preloaderDone)
  const reducedMotion = usePrefersReducedMotion()

  // Line-by-line mask reveal after the preloader finishes
  useEffect(() => {
    const el = headlineRef.current
    if (!el || reducedMotion || !preloaderDone) return undefined
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll('[data-hero-line]'),
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.12, ease: 'power3.out' }
      )
    }, el)
    return () => ctx.revert()
  }, [preloaderDone, reducedMotion])

  // Scroll parallax for the floating decorations
  useEffect(() => {
    const section = sectionRef.current
    if (!section || reducedMotion) return undefined
    const ctx = gsap.context(() => {
      section.querySelectorAll('[data-parallax-speed]').forEach((node) => {
        const speed = Number(node.getAttribute('data-parallax-speed')) || 40
        gsap.to(node, {
          y: -speed,
          rotation: speed > 50 ? 18 : -14,
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: true },
        })
      })
    }, section)
    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden px-5 pb-28 pt-28 sm:px-8 lg:pt-32"
    >
      {/* Green blob */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 640"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -right-20 top-0 h-full w-[62%] max-w-[900px] text-matcha-dark"
      >
        {/* Path extends past x=600 so the blob always bleeds to the right edge */}
        <path fill="currentColor" d="M720 0V640H600c-60 10-120-30-140-90-20-70 30-110-10-170-40-60-140-50-190-110-60-70-20-150 40-190 70-50 170-60 300-80z" />
      </svg>

      {/* Rotating badge */}
      <div aria-hidden="true" className="spin-slow absolute right-6 top-28 hidden h-28 w-28 sm:block lg:right-16">
        <svg viewBox="0 0 120 120" className="h-full w-full text-cream/90">
          <defs><path id="badge-ring" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" /></defs>
          <text fontSize="11" letterSpacing="3" fill="currentColor"><textPath href="#badge-ring">FRESH · COZY · CAFE VIBES · FRESH · COZY ·</textPath></text>
        </svg>
        <span className="absolute inset-0 grid place-items-center font-script text-2xl text-cream">Cafe♡</span>
      </div>

      {/* Spark lines */}
      <div aria-hidden="true" className="absolute right-[34%] top-24 hidden gap-1 lg:flex">
        {[-20, 0, 20].map((r) => (
          <span key={r} className="spark block h-7 w-[3px] rounded-full bg-apricot" style={{ transform: `rotate(${r}deg)` }} />
        ))}
      </div>

      {/* Floating beans & leaves */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div data-parallax-speed="70" className="absolute left-[8%] top-[18%] h-6 w-10 rounded-full bg-matcha/20" style={{ transform: 'rotate(-24deg)' }} />
        <div data-parallax-speed="45" className="absolute right-[12%] top-[16%] h-7 w-5 rounded-full bg-apricot/35" style={{ transform: 'rotate(18deg)' }} />
        <div data-parallax-speed="90" className="hidden h-8 w-12 rounded-full bg-matcha-light sm:absolute sm:bottom-[18%] sm:left-[44%] sm:block" style={{ transform: 'rotate(32deg)' }} />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <p className="mb-4 text-sm font-medium tracking-[0.14em] text-matcha-dark">GOOD COFFEE. GOOD MOOD.</p>
          <h1 ref={headlineRef} aria-label="Matcha & Cream, your cozy café spot" className="font-display text-ink">
            <span className="block overflow-hidden pb-1">
              <span data-hero-line className="block text-fluid-hero font-bold">Matcha &amp; Cream</span>
            </span>
            <span className="block overflow-hidden pb-4">
              <span data-hero-line className="block text-fluid-h1 font-normal">
                Your Cozy Café{' '}
                <span className="relative inline-block">
                  Spot
                  <HandUnderline className="absolute -bottom-2 left-0 h-3 w-full text-apricot" />
                </span>
              </span>
            </span>
          </h1>
          <p className="mt-4 text-fluid-body text-ink/75">
            Fresh coffee, delicious treats and a calm vibe, perfect for your everyday break.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <HeroActionButton to="/menu" variant="primary">Explore Menu →</HeroActionButton>
            <button type="button" className="inline-flex items-center gap-2 rounded-full border border-matcha-dark/40 px-6 py-3 text-sm font-medium text-matcha-dark transition hover:bg-matcha-dark hover:text-cream">
              <Play className="h-4 w-4" aria-hidden="true" /> Watch Video
            </button>
          </div>
        </div>

        {/* Cup photo inside the blob, gently floating */}
        <div className="flex justify-center lg:col-span-6">
          <motion.div
            animate={reducedMotion ? undefined : { y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="aspect-square w-full max-w-[300px] overflow-hidden rounded-full border-[6px] border-cream shadow-elevated sm:max-w-[400px] lg:max-w-[440px]"
          >
            <SkeletonImage src={HERO_IMAGE} alt="Matcha latte in a ceramic cup" loading="eager" className="h-full w-full" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
