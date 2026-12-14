import { useEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery'

export function SplitText({
  text,
  as: Tag = 'h2',
  className = '',
  mode = 'words',
  immediate = false,
  delay = 0,
}) {
  const containerRef = useRef(null)
  const reducedMotion = usePrefersReducedMotion()

  const tokens = mode === 'chars' ? text.split('') : text.split(' ')

  useEffect(() => {
    const el = containerRef.current
    if (!el || reducedMotion) return undefined

    const items = el.querySelectorAll('[data-split-token]')
    if (!items.length) return undefined

    const ctx = gsap.context(() => {
      const vars = {
        yPercent: 0,
        opacity: 1,
        duration: 0.75,
        stagger: mode === 'chars' ? 0.018 : 0.055,
        ease: 'power3.out',
        delay,
      }

      if (!immediate) {
        vars.scrollTrigger = {
          trigger: el,
          start: 'top 86%',
          once: true,
        }
      }

      gsap.fromTo(items, { yPercent: 110, opacity: 0 }, vars)
    }, el)

    return () => ctx.revert()
  }, [text, mode, immediate, delay, reducedMotion])

  return (
    <Tag ref={containerRef} className={className} aria-label={text}>
      {tokens.map((token, idx) => (
        <span
          key={`${token}-${idx}`}
          className="inline-block overflow-hidden align-bottom"
          aria-hidden="true"
        >
          <span data-split-token className="inline-block">
            {token}
            {mode === 'words' && idx < tokens.length - 1 ? '\u00A0' : ''}
          </span>
        </span>
      ))}
    </Tag>
  )
}
