import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { AnimatePresence, motion } from 'framer-motion'
import { BRAND } from '../../lib/config'
import { setPreloaderDone } from '../../store/slices/uiSlice'
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery'

const SESSION_KEY = 'matcha_cream_preloader_done'

export function Preloader() {
  const dispatch = useDispatch()
  const preloaderDone = useSelector((state) => state.ui.preloaderDone)
  const reducedMotion = usePrefersReducedMotion()

  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    return sessionStorage.getItem(SESSION_KEY) !== '1'
  })

  useEffect(() => {
    if (!visible || reducedMotion) {
      if (!preloaderDone) dispatch(setPreloaderDone(true))
      return undefined
    }

    const timer = setTimeout(() => {
      setVisible(false)
      sessionStorage.setItem(SESSION_KEY, '1')
    }, 1150)

    return () => clearTimeout(timer)
  }, [visible, reducedMotion, preloaderDone, dispatch])

  return (
    <AnimatePresence onExitComplete={() => dispatch(setPreloaderDone(true))}>
      {visible && !reducedMotion && (
        <motion.div
          aria-hidden="true"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-cream"
        >
          <div className="flex flex-col items-center gap-5">
            <div className="relative">
              <motion.div
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-2 rounded-full border border-matcha-dark/20"
              >
                <span className="absolute -top-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-apricot shadow-soft" />
              </motion.div>
              <div className="relative h-20 w-20 overflow-hidden rounded-full bg-matcha-light/60 p-4 shadow-card">
                <motion.div
                  initial={{ y: '100%' }}
                  animate={{ y: '8%' }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 bg-matcha"
                />
                <svg
                  viewBox="0 0 48 48"
                  className="relative z-10 h-full w-full text-cream"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 18h20v12a10 10 0 0 1-10 10h0a10 10 0 0 1-10-10V18z" />
                  <path d="M32 21h4a4 4 0 0 1 0 8h-4" />
                  <motion.path
                    d="M18 11c0-2 2-3 2-5"
                    animate={{ opacity: [0.25, 1, 0.25], y: [1, -1, 1] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <motion.path
                    d="M24 11c0-2 2-3 2-5"
                    animate={{ opacity: [0.25, 1, 0.25], y: [-1, 1, -1] }}
                    transition={{ duration: 1.6, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
                  />
                </svg>
              </div>
            </div>
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2, ease: 'easeOut' }}
              className="font-display text-2xl font-medium tracking-tight text-ink"
            >
              {BRAND.name}
            </motion.span>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="-mt-3 text-sm text-ink/60"
            >
              {BRAND.tagline}
            </motion.p>
            <div aria-hidden="true" className="-mt-2 flex gap-1.5">
              {[0, 1, 2].map((dot) => (
                <motion.span
                  key={dot}
                  animate={{ opacity: [0.35, 1, 0.35], scale: [0.8, 1, 0.8] }}
                  transition={{
                    duration: 0.9,
                    delay: dot * 0.16,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="h-1.5 w-1.5 rounded-full bg-matcha-dark"
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
