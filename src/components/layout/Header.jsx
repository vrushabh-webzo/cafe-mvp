import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Heart, Leaf, Menu, ShoppingBag, X } from 'lucide-react'
import { BRAND } from '../../lib/config'
import { selectCartCount } from '../../store/slices/cartSlice'
import { AnnouncementBar } from '../sections/AnnouncementBar'
import {
  setCartDrawerOpen,
  setMobileMenuOpen,
  toggleMobileMenu,
} from '../../store/slices/uiSlice'
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/menu' },
  { label: 'About', to: '/about' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'Reviews', to: '/#reviews' },
  { label: 'Contact', to: '/contact' },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()
  const dispatch = useDispatch()
  const cartCount = useSelector(selectCartCount)
  const isMobileMenuOpen = useSelector((state) => state.ui.mobileMenuOpen)
  const reducedMotion = usePrefersReducedMotion()

  const menuButtonRef = useRef(null)
  const mobileMenuRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    dispatch(setMobileMenuOpen(false))
  }, [location.pathname, location.hash, dispatch])

  useEffect(() => {
    if (!isMobileMenuOpen) return undefined

    const menuEl = mobileMenuRef.current
    const focusables = menuEl
      ? Array.from(
        menuEl.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      )
      : []

    if (focusables.length > 0) {
      focusables[0].focus()
    }

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        dispatch(setMobileMenuOpen(false))
        menuButtonRef.current?.focus()
        return
      }

      if (event.key === 'Tab' && focusables.length > 0) {
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isMobileMenuOpen, dispatch])

  const menuContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: reducedMotion ? 0 : 0.25,
        staggerChildren: reducedMotion ? 0 : 0.06,
        delayChildren: reducedMotion ? 0 : 0.06,
      },
    },
    exit: {
      opacity: 0,
      transition: { duration: reducedMotion ? 0 : 0.2 },
    },
  }

  const menuItemVariants = {
    hidden: { opacity: 0, y: reducedMotion ? 0 : 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reducedMotion ? 0 : 0.35,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-40 border-b transition-all duration-300 ${isScrolled || isMobileMenuOpen
          ? 'border-cream/30 bg-cream/70 shadow-header backdrop-blur-xl'
          : 'border-transparent bg-transparent shadow-none backdrop-blur-none'
          }`}
      >
        <div
          className={`overflow-hidden transition-all duration-300 ${isScrolled || isMobileMenuOpen ? 'max-h-0' : 'max-h-24'
            }`}
        >
          <AnnouncementBar />
        </div>
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
          {/* Logo left: leaf icon + two-line serif lockup */}
          <Link
            to="/"
            className="flex items-center gap-2.5 rounded-2xl py-1 pr-2 text-ink transition-opacity hover:opacity-85"
          >
            <span
              aria-hidden="true"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-matcha-dark text-cream shadow-soft"
            >
              <Leaf className="h-4 w-4" strokeWidth={2} />
            </span>
            <span className="font-display text-lg font-semibold leading-[1.02] tracking-tight text-ink">
              <span className="block">Matcha</span>
              <span className="block text-matcha-dark">&amp; Cream</span>
            </span>
          </Link>

          {/* Centered navigation */}
          <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((item) => {
              const isHashLink = item.to.startsWith('/#')
              if (isHashLink) {
                const isActive = location.pathname === '/' && location.hash === item.to.slice(1)
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`text-fluid-sm font-medium transition-colors ${isActive ? 'text-matcha-dark' : 'text-ink/80 hover:text-ink'
                      }`}
                  >
                    <span className="nav-link-underline" data-active={isActive}>
                      {item.label}
                    </span>
                  </Link>
                )
              }

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `text-fluid-sm font-medium transition-colors ${isActive && !location.hash ? 'text-matcha-dark' : 'text-ink/80 hover:text-ink'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <span className="nav-link-underline" data-active={isActive && !location.hash}>
                      {item.label}
                    </span>
                  )}
                </NavLink>
              )
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* <Link
              to="/wishlist"
              aria-label="Saved favorites"
              className="hidden h-10 w-10 items-center justify-center rounded-full text-ink/80 transition-all duration-200 hover:-translate-y-0.5 hover:bg-matcha-light/70 hover:text-ink lg:inline-flex"
            >
              <Heart className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </Link>

            <button
              type="button"
              onClick={() => dispatch(setCartDrawerOpen(true))}
              aria-label={`Open basket with ${cartCount} items`}
              className="relative hidden h-10 w-10 items-center justify-center rounded-full text-ink/80 transition-all duration-200 hover:-translate-y-0.5 hover:bg-matcha-light/70 hover:text-ink lg:inline-flex"
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.75} />
              <AnimatePresence mode="popLayout">
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={reducedMotion ? false : { scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 460, damping: 20 }}
                    className="absolute -right-0.5 -top-0.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-matcha-dark px-1 text-[11px] font-semibold text-cream shadow-soft"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button> */}

            <Link
              to="/contact"
              className={`group hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium shadow-soft transition-colors duration-200 sm:inline-flex ${location.pathname === '/' && !isScrolled
                ? 'bg-cream text-matcha-dark hover:bg-apricot hover:text-ink'
                : 'bg-matcha-dark text-cream hover:bg-ink'
                }`}
            >
              <span>Visit Café</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.85}
              />
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => dispatch(toggleMobileMenu())}
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-matcha-light/60 lg:hidden"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.75} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen cream menu with focus trap */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            ref={mobileMenuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            variants={menuContainerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-30 flex flex-col justify-between bg-cream/95 px-6 pb-10 pt-28 backdrop-blur-lg lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-3.5">
              {NAV_LINKS.map((item) => (
                <motion.div key={item.to} variants={menuItemVariants}>
                  <Link
                    to={item.to}
                    className="block font-display text-3xl font-medium tracking-tight text-ink transition-colors hover:text-matcha-dark sm:text-4xl"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                variants={menuItemVariants}
                className="mt-6 flex flex-wrap items-center gap-3 pt-4"
              >
                <Link
                  to="/wishlist"
                  className="inline-flex items-center gap-2 rounded-full bg-cream-deep px-5 py-2.5 text-sm font-medium text-ink"
                >
                  <Heart className="h-4 w-4 text-matcha-dark" />
                  <span>Wishlist</span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    dispatch(setMobileMenuOpen(false))
                    dispatch(setCartDrawerOpen(true))
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-cream-deep px-5 py-2.5 text-sm font-medium text-ink"
                >
                  <ShoppingBag className="h-4 w-4 text-matcha-dark" />
                  <span>Basket ({cartCount})</span>
                </button>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-matcha-dark px-5 py-2.5 text-sm font-medium text-cream"
                >
                  <span>Visit Café →</span>
                </Link>
              </motion.div>
            </nav>

            <motion.div
              variants={menuItemVariants}
              className="flex items-end justify-between text-sm text-ink/70"
            >
              <div>
                <p className="font-medium text-ink">{BRAND.tagline}</p>
                <p className="mt-1">{BRAND.address}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  dispatch(setMobileMenuOpen(false))
                  menuButtonRef.current?.focus()
                }}
                className="rounded-full bg-ink px-4 py-2 text-xs font-medium text-cream"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
