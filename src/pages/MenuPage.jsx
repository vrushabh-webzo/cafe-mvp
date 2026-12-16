import { useDispatch, useSelector } from 'react-redux'
import { Clock, Heart, Leaf, Phone } from 'lucide-react'
import { PRODUCTS, PRODUCT_CATEGORIES } from '../data/products'
import { BRAND, HOURS, formatPrice } from '../lib/config'
import { selectActiveCategory, setActiveCategory } from '../store/slices/menuSlice'
import { SkeletonImage } from '../components/ui/SkeletonImage'

const PHONE_LINK = `tel:${BRAND.phone.replace(/[^+\d]/g, '')}`
const askLink = (name) =>
  `mailto:${BRAND.email}?subject=${encodeURIComponent(`Is ${name} available today?`)}`

const LABEL = 'inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium text-ink'

export default function MenuPage() {
  const dispatch = useDispatch()
  const active = useSelector(selectActiveCategory)
  const items = active === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === active)

  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 pt-40 sm:px-8">
      <p className="text-sm font-medium tracking-[0.14em] text-matcha-dark">OUR MENU</p>
      <h1 className="mt-3 text-fluid-h1 font-semibold text-ink">Seasonal Menu</h1>
      <p className="mt-4 text-fluid-body text-ink/75">
        Coffee, matcha and food made fresh every day.
      </p>

      {/* Opening hours and contact */}
      <div className="mt-8 flex flex-col gap-4 rounded-card bg-cream-deep p-5 shadow-soft md:flex-row md:items-center md:justify-between">
        <div className="flex gap-3">
          <Clock className="h-6 w-6 shrink-0 text-matcha-dark" aria-hidden="true" />
          <p className="text-ink">
            <span className="block font-semibold">Open daily {HOURS.open} – {HOURS.close}</span>
            <span className="text-sm text-ink/70">Some items can sell out. Ask us about allergens.</span>
          </p>
        </div>
        <a href={PHONE_LINK} className="inline-flex items-center justify-center gap-2 rounded-full bg-matcha-dark px-6 py-3 text-sm font-medium text-cream transition hover:bg-ink">
          <Phone className="h-4 w-4" aria-hidden="true" /> Call to order
        </a>
      </div>

      {/* Category tabs */}
      <div className="mt-8 flex flex-wrap gap-2.5" role="group" aria-label="Menu categories">
        {PRODUCT_CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={active === category}
            onClick={() => dispatch(setActiveCategory(category))}
            className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
              active === category
                ? 'bg-matcha-dark text-cream'
                : 'bg-matcha-light/70 text-ink hover:bg-matcha-light'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Item cards */}
      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
          <li key={p.id} className="group flex flex-col overflow-hidden rounded-card bg-cream-deep/60 shadow-soft transition-[transform,box-shadow] duration-300 ease-out hover:shadow-elevated motion-safe:hover:-translate-y-1.5">
            <SkeletonImage
              src={p.image}
              alt={p.name}
              className="aspect-[4/3]"
              imgClassName="motion-safe:group-hover:scale-105"
            />
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-fluid-h3 font-medium text-ink transition-colors duration-300 group-hover:text-matcha-dark">{p.name}</h2>
                <span className="font-semibold text-matcha-dark">{formatPrice(p.price)}</span>
              </div>
              <p className="mt-2 text-fluid-sm text-ink/75">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.isBestSeller && (
                  <span className={`${LABEL} bg-apricot/40`}>
                    <Heart className="h-3 w-3" aria-hidden="true" /> Favorite
                  </span>
                )}
                {p.isVegetarian && (
                  <span className={`${LABEL} bg-matcha-light`}>
                    <Leaf className="h-3 w-3" aria-hidden="true" /> Vegetarian
                  </span>
                )}
              </div>
              <a href={askLink(p.name)} className="mt-auto pt-5 text-sm font-medium text-matcha-dark transition-colors hover:text-ink">
                Ask about availability <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
