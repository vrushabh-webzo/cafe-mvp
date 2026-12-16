import { Instagram } from 'lucide-react'
import { motion } from 'framer-motion'
import { Reveal } from '../ui/Reveal'
import { SkeletonImage } from '../ui/SkeletonImage'
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery'

// Change this to your real page
const INSTAGRAM_URL = 'https://www.instagram.com/'

const url = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=700&q=80`

// Machine and people photos: add your own files to public/images
const PHOTOS = [
  { label: 'Food', src: url('1541519227354-08fa5d50c44d'), alt: 'Toast on a plate' },
  { label: 'Coffee', src: url('1509042239860-f550ce710b93'), alt: 'Latte art' },
  { label: 'Interior', src: url('1554118811-1e0d58224f24'), alt: 'Café interior' },
    { label: 'Machines', src: url('1461963040894-7ee721035376'), alt: 'Espresso machine' },
  { label: 'People', src: url('1543269865-cbf427effbad'), alt: 'Friends at a coffee shop' },
  { label: 'Bakes', src: url('1509440159596-0249088772ff'), alt: 'Fresh bakes' },
]

export function GallerySection() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <section id="gallery" className="scroll-mt-20 px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium tracking-[0.14em] text-matcha-dark">GALLERY</p>
            <h2 className="mt-3 text-fluid-h2 font-semibold text-ink">A Look Inside</h2>
          </div>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-matcha-dark px-6 py-3 text-sm font-medium text-cream transition hover:bg-ink">
            <Instagram className="h-4 w-4" aria-hidden="true" /> Follow us
          </a>
        </Reveal>
        <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-3">
          {PHOTOS.map((p, i) => (
            <motion.li
              key={p.label}
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.06, duration: reducedMotion ? 0 : 0.45 }}
              whileHover={reducedMotion ? undefined : { y: -5 }}
              className="group relative overflow-hidden rounded-card shadow-soft transition-shadow duration-300 hover:shadow-elevated"
            >
              <SkeletonImage src={p.src} alt={p.alt} className="aspect-[4/3]" imgClassName="motion-safe:group-hover:!scale-105" />
              <span className="absolute bottom-3 left-3 rounded-full bg-cream/90 px-3 py-1 text-xs font-medium text-ink">
                {p.label}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
