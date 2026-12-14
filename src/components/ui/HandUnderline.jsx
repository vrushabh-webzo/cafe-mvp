import { motion } from 'framer-motion'

// Hand-drawn wavy underline that draws itself when scrolled into view
export function HandUnderline({ className = '' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 200 12" preserveAspectRatio="none" className={className}>
      <motion.path
        d="M2 8 C 30 2, 60 12, 100 6 S 170 3, 198 7"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.5, ease: 'easeOut' }}
      />
    </svg>
  )
}
