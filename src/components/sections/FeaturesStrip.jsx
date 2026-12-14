import { Coffee, Heart, Leaf, Smile } from 'lucide-react'
import { motion } from 'framer-motion'

const FEATURES = [
  { icon: Leaf, title: 'Fresh Ingredients', text: 'Always Organic' },
  { icon: Coffee, title: 'Premium Coffee', text: 'Bean to Cup' },
  { icon: Heart, title: 'Cozy Ambience', text: 'Relax & Unwind' },
  { icon: Smile, title: 'Friendly Service', text: 'With a Smile' },
]

export function FeaturesStrip() {
  return (
    <section className="relative z-20 -mt-14 px-5 sm:px-8" aria-label="Why guests love us">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-6 rounded-card-lg bg-cream-deep px-4 py-6 shadow-card lg:grid-cols-4 lg:divide-x lg:divide-matcha-dark/15">
        {FEATURES.map(({ icon: Icon, title, text }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            whileHover="hover"
            className="flex items-center justify-center gap-3 px-3"
          >
            <motion.span variants={{ hover: { y: -3, rotate: -6 } }} className="text-matcha-dark">
              <Icon className="h-8 w-8" strokeWidth={1.5} />
            </motion.span>
            <span>
              <span className="block font-medium text-ink">{title}</span>
              <span className="block text-sm text-ink/60">{text}</span>
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
