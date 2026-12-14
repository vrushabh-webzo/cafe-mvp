import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, X } from 'lucide-react'
import { dismissToast } from '../../store/slices/uiSlice'
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery'

function ToastItem({ toast, onDismiss, reducedMotion }) {
  useEffect(() => {
    const timer = setTimeout(() => onDismiss(toast.id), 3200)
    return () => clearTimeout(timer)
  }, [toast.id, onDismiss])

  return (
    <motion.div
      layout={!reducedMotion}
      initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.96 }}
      transition={{ duration: reducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-auto flex w-80 items-start gap-3 rounded-card-sm bg-ink p-4 text-cream shadow-elevated"
    >
      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-matcha text-cream">
        <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
      </span>
      <div className="flex-1 text-sm">
        <p className="font-medium text-cream">{toast.title}</p>
        {toast.description && <p className="mt-0.5 text-xs text-cream/75">{toast.description}</p>}
      </div>
      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        aria-label="Dismiss notification"
        className="rounded-full p-1 text-cream/60 transition-colors hover:bg-cream/10 hover:text-cream"
      >
        <X className="h-4 w-4" />
      </button>
    </motion.div>
  )
}

export function ToastContainer() {
  const toasts = useSelector((state) => state.ui.toasts)
  const dispatch = useDispatch()
  const reducedMotion = usePrefersReducedMotion()

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed bottom-5 right-5 z-50 flex flex-col gap-2.5"
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => (
          <ToastItem
            key={toast.id}
            toast={toast}
            reducedMotion={reducedMotion}
            onDismiss={(id) => dispatch(dismissToast(id))}
          />
        ))}
      </AnimatePresence>
    </div>
  )
}
