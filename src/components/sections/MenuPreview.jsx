import { Plus } from 'lucide-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { PRODUCTS } from '../../data/products'
import { formatPrice } from '../../lib/config'
import { addItem } from '../../store/slices/cartSlice'
import { addToast } from '../../store/slices/uiSlice'
import { Reveal } from '../ui/Reveal'
import { SkeletonImage } from '../ui/SkeletonImage'
import { HandUnderline } from '../ui/HandUnderline'

export function MenuPreview() {
  const dispatch = useDispatch()
  const featured = PRODUCTS.filter((p) => p.isFeatured).slice(0, 3)

  const add = (p) => {
    dispatch(addItem({ id: p.id, name: p.name, price: p.price, image: p.image }))
    dispatch(addToast({ title: 'Added to cart', description: p.name }))
  }

  return (
    <section id="menu" className="px-5 py-20 sm:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <Reveal>
          <p className="text-sm font-medium tracking-[0.14em] text-matcha-dark">OUR MENU</p>
          <h2 className="mt-3 text-fluid-h1 font-semibold text-ink">
            A Perfect Blend <span className="block">of Taste &amp; <span className="relative inline-block">Health<HandUnderline className="absolute -bottom-2 left-0 h-3 w-full text-apricot" /></span></span>
          </h2>
          <p className="mt-6 text-fluid-body text-ink/75">From rich coffee to refreshing matcha, we have something for everyone.</p>
          <Link to="/menu" className="mt-8 inline-flex rounded-full bg-matcha-dark px-6 py-3 text-sm font-medium text-cream transition hover:bg-ink">View Full Menu →</Link>
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-3">
          {featured.map((p, i) => (
            <motion.li
              key={p.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.1, duration: 0.55 }}
              whileHover={{ y: -6 }}
              className="group overflow-hidden rounded-card bg-cream-deep/60 shadow-soft transition-shadow hover:shadow-elevated"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <SkeletonImage src={p.image} alt={p.name} className="h-full w-full transition-transform duration-500 group-hover:scale-[1.06]" />
                <button type="button" onClick={() => add(p)} aria-label={`Add ${p.name} to cart`} className="absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full bg-matcha-dark text-cream opacity-100 shadow-soft transition focus-visible:opacity-100 sm:opacity-0 sm:group-hover:opacity-100">
                  <Plus className="h-5 w-5" />
                </button>
              </div>
              <div className="p-4">
                <h3 className="text-base font-medium text-ink">{p.name}</h3>
                <p className="mt-1 font-semibold text-ink">{formatPrice(p.price)}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
