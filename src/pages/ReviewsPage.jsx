import { Link } from 'react-router-dom'
import { REVIEWS } from '../components/sections/TestimonialsSection'
import { Reveal } from '../components/ui/Reveal'

export default function ReviewsPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 pt-40 sm:px-8">
      <p className="text-sm font-medium tracking-[0.14em] text-matcha-dark">REVIEWS</p>
      <h1 className="mt-3 text-fluid-h1 font-semibold text-ink">What Our Guests Say</h1>

      <ul className="mt-10 grid gap-6 md:grid-cols-3">
        {REVIEWS.map((r, i) => (
          <li key={r.name}>
            <Reveal delay={i * 0.08} className="h-full">
              <figure className="flex h-full flex-col rounded-card bg-cream-deep p-7 shadow-card">
                <blockquote className="flex-1 text-ink">&ldquo;{r.quote}&rdquo;</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-matcha-dark font-display text-cream" aria-hidden="true">
                    {r.name[0]}
                  </span>
                  <span className="font-medium text-ink">{r.name}</span>
                </figcaption>
              </figure>
            </Reveal>
          </li>
        ))}
      </ul>

      <div className="mt-12 rounded-card-lg bg-matcha-dark px-6 py-10 text-center text-cream">
        <h2 className="text-fluid-h3 font-medium">Been to see us?</h2>
        <Link to="/contact" className="mt-5 inline-flex rounded-full bg-apricot px-6 py-3 text-sm font-medium text-ink transition hover:brightness-95">
          Share your feedback →
        </Link>
      </div>
    </section>
  )
}
