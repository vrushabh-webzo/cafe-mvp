import { useEffect, useRef, useState } from 'react'
import { gsap } from '../../lib/gsap'
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery'

export function Counter({ end, duration = 1.4, prefix = '', suffix = '', decimals = 0, className = '' }) {
  const ref = useRef(null)
  const reducedMotion = usePrefersReducedMotion()
  const [display, setDisplay] = useState(() => (0).toFixed(decimals))

  useEffect(() => {
    const el = ref.current
    if (!el || reducedMotion) return undefined

    const counter = { value: 0 }
    const ctx = gsap.context(() => {
      gsap.to(counter, {
        value: end,
        duration,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
        onUpdate: () => {
          setDisplay(counter.value.toFixed(decimals))
        },
      })
    }, el)

    return () => ctx.revert()
  }, [end, duration, decimals, reducedMotion])

  return (
    <span ref={ref} className={className}>
      {prefix}
      {reducedMotion ? end.toFixed(decimals) : display}
      {suffix}
    </span>
  )
}
