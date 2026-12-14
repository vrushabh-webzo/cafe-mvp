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
            <div className="relative h-20 w-20 overflow-hidden rounded-full bg-matcha-light/60 p-4 shadow-card">
              {/* Coffee fill rising inside cup emblem */}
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
                <path d="M18 11c0-2 2-3 2-5" />
                <path d="M24 11c0-2 2-3 2-5" />
              </svg>
            </div>
            <span className="font-display text-2xl font-medium tracking-tight text-ink">
              {BRAND.name}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
