import { forwardRef } from 'react'
import { Link } from 'react-router-dom'

const VARIANTS = {
  primary: 'bg-matcha text-cream shadow-soft hover:bg-matcha/92',
  secondary: 'bg-matcha-light/75 text-ink hover:bg-matcha-light',
  apricot: 'bg-apricot text-ink shadow-soft hover:bg-apricot/90',
  outline: 'bg-transparent text-ink ring-1 ring-ink/15 hover:bg-matcha-light/40',
  ghost: 'bg-transparent text-ink hover:bg-matcha-light/50',
}

const SIZES = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
}

export const Button = forwardRef(function Button(
  {
    variant = 'primary',
    size = 'md',
    to,
    className = '',
    children,
    type = 'button',
    ...props
  },
  ref
) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50'
  const classes = `${base} ${VARIANTS[variant] || VARIANTS.primary} ${SIZES[size] || SIZES.md} ${className}`

  if (to) {
    return (
      <Link ref={ref} to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <button ref={ref} type={type} className={classes} {...props}>
      {children}
    </button>
  )
})
