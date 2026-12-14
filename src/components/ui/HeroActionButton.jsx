import { Link } from 'react-router-dom'
import { useMagnetic } from '../../hooks/useMagnetic'
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery'

export function HeroActionButton({
  to,
  href,
  variant = 'primary',
  children,
  className = '',
}) {
  const magneticRef = useMagnetic(0.2)
  const reducedMotion = usePrefersReducedMotion()

  const isPrimary = variant === 'primary'
  const baseClasses = `group relative inline-flex items-center justify-center overflow-hidden rounded-full px-7 py-3.5 text-sm font-medium transition-shadow duration-300 ${
    isPrimary
      ? 'bg-matcha text-cream shadow-soft hover:shadow-card'
      : 'bg-matcha-light/80 text-ink shadow-soft hover:shadow-card'
  } ${className}`

  const sweepBg = isPrimary ? 'bg-ink' : 'bg-apricot'

  const content = (
    <>
      {/* Fill-sweep background */}
      {!reducedMotion && (
        <span
          aria-hidden="true"
          className={`absolute inset-0 origin-left scale-x-0 rounded-full transition-transform duration-300 ease-out group-hover:scale-x-100 ${sweepBg}`}
        />
      )}
      {/* Rolling text */}
      <span className="relative z-10 inline-flex h-5 overflow-hidden leading-5">
        <span
          className={`inline-block transition-transform duration-300 ease-out ${
            reducedMotion ? '' : 'group-hover:-translate-y-full'
          }`}
        >
          <span className="block">{children}</span>
          <span
            aria-hidden="true"
            className={`block ${isPrimary ? 'text-cream' : 'text-ink'}`}
          >
            {children}
          </span>
        </span>
      </span>
    </>
  )

  if (to) {
    return (
      <span ref={magneticRef} className="inline-block">
        <Link to={to} className={baseClasses}>
          {content}
        </Link>
      </span>
    )
  }

  return (
    <span ref={magneticRef} className="inline-block">
      <a href={href} className={baseClasses}>
        {content}
      </a>
    </span>
  )
}
