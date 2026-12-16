import { Link } from 'react-router-dom'

export function HeroActionButton({
  to,
  href,
  variant = 'primary',
  children,
  className = '',
}) {
  const isPrimary = variant === 'primary'
  const baseClasses = `group relative inline-flex items-center justify-center overflow-hidden rounded-full px-7 py-3.5 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card ${
    isPrimary
      ? 'bg-matcha text-cream shadow-soft hover:bg-matcha-dark'
      : 'bg-matcha-light/80 text-ink shadow-soft hover:bg-matcha-light'
  } ${className}`
  const fillClasses = isPrimary ? 'bg-matcha-dark' : 'bg-apricot'

  if (to) {
    return (
      <Link to={to} className={baseClasses}>
        <span
          aria-hidden="true"
          className={`absolute inset-0 origin-left scale-x-0 rounded-full transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none ${fillClasses}`}
        />
        <span className="relative z-10">{children}</span>
      </Link>
    )
  }

  return (
    <a href={href} className={baseClasses}>
      <span
        aria-hidden="true"
        className={`absolute inset-0 origin-left scale-x-0 rounded-full transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none ${fillClasses}`}
      />
      <span className="relative z-10">{children}</span>
    </a>
  )
}
