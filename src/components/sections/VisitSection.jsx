import { Clock, MapPin } from 'lucide-react'
import { BRAND, HOURS } from '../../lib/config'
import { Reveal } from '../ui/Reveal'

const DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(BRAND.address)}`

export function VisitSection() {
  return (
    <section id="visit" className="scroll-mt-20 px-5 py-16 sm:px-8">
      <Reveal className="mx-auto max-w-7xl rounded-card-lg bg-cream-deep px-6 py-10 shadow-card transition-shadow duration-300 hover:shadow-elevated md:px-10">
        <p className="text-sm font-medium tracking-[0.14em] text-matcha-dark">VISIT US</p>
        <h2 className="mt-3 text-fluid-h2 font-semibold text-ink">Find Your Table</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div className="flex gap-3">
            <Clock className="h-6 w-6 shrink-0 text-matcha-dark" />
            <p>Open daily<br />{HOURS.open} – {HOURS.close}</p>
          </div>
          <div className="flex gap-3">
            <MapPin className="h-6 w-6 shrink-0 text-matcha-dark" />
            <p>{BRAND.address}<br />{BRAND.phone}</p>
          </div>
        </div>
        <a href={DIRECTIONS} target="_blank" rel="noreferrer" className="mt-8 inline-flex rounded-full bg-matcha-dark px-6 py-3 text-sm font-medium text-cream transition hover:bg-ink">
          Get Directions →
        </a>
      </Reveal>
    </section>
  )
}
