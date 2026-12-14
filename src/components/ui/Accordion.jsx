import { useId, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery'

export function Accordion({ items = [], className = '' }) {
  const [openIndex, setOpenIndex] = useState(0)
  const baseId = useId()
  const reducedMotion = usePrefersReducedMotion()

  return (
    <div className={`space-y-3 ${className}`}>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx
        const panelId = `${baseId}-panel-${idx}`
        const buttonId = `${baseId}-btn-${idx}`

        return (
          <div
            key={item.question}
            className="overflow-hidden rounded-card bg-white/70 shadow-soft transition-shadow hover:shadow-card"
          >
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display text-lg font-medium text-ink"
            >
              <span>{item.question}</span>
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.25 }}
                className="shrink-0 text-matcha"
              >
                <ChevronDown className="h-5 w-5" strokeWidth={1.75} />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={reducedMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: reducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-5 text-fluid-sm text-ink/75">{item.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
