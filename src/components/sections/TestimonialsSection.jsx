import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { HandUnderline } from '../ui/HandUnderline'
import { Reveal } from '../ui/Reveal'

export const REVIEWS = [
  { name: 'Sarah M.', quote: 'Matcha & Cream is my happy place! The coffee is amazing and the vibe is just perfect.', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80' },
  { name: 'Daniel R.', quote: 'The iced matcha latte is the best in town, and the staff always make you feel welcome.', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80' },
  { name: 'Priya K.', quote: 'Quiet, bright and cozy. I come here to work and always leave in a better mood.', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80' },
]

export function TestimonialsSection() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const go = (d) => setI((v) => (v + d + REVIEWS.length) % REVIEWS.length)

  useEffect(() => {
    if (paused) return undefined
    const id = setInterval(() => setI((v) => (v + 1) % REVIEWS.length), 6000)
    return () => clearInterval(id)
  }, [paused])

  const r = REVIEWS[i]
  return (
    <section id="reviews" className="px-5 py-16 sm:px-8">
      <Reveal className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[4fr_8fr]">
        <div>
          <p className="text-sm font-medium tracking-[0.14em] text-matcha-dark">TESTIMONIALS</p>
          <h2 className="mt-3 text-fluid-h2 font-semibold text-ink">
            What Our Guests <span className="relative inline-block">Say<HandUnderline className="absolute -bottom-2 left-0 h-3 w-full text-apricot" /></span>
          </h2>
        </div>
        <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <div className="min-h-[120px] w-full overflow-hidden rounded-card border border-matcha-dark/10 bg-cream-deep/50 p-5 transition-shadow duration-300 hover:shadow-card sm:w-auto sm:flex-1" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.figure key={i} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.35 }} className="flex flex-col items-center gap-4 text-center sm:flex-row sm:gap-5 sm:text-left">
                  <img src={r.img} alt={r.name} loading="lazy" className="h-20 w-20 shrink-0 rounded-full object-cover" />
                  <blockquote>
                    <p className="text-ink">&ldquo;{r.quote}&rdquo;</p>
                    <figcaption className="mt-2 text-sm text-ink/60">&mdash; {r.name}</figcaption>
                  </blockquote>
                </motion.figure>
              </AnimatePresence>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => go(-1)} aria-label="Previous review" className="grid h-11 w-11 place-items-center rounded-full border border-matcha-dark/30 text-matcha-dark transition hover:bg-matcha-dark hover:text-cream"><ChevronLeft className="h-5 w-5" /></button>
              <button type="button" onClick={() => go(1)} aria-label="Next review" className="grid h-11 w-11 place-items-center rounded-full border border-matcha-dark/30 text-matcha-dark transition hover:bg-matcha-dark hover:text-cream"><ChevronRight className="h-5 w-5" /></button>
            </div>
          </div>
          <div className="mt-4 flex justify-center gap-2">
            {REVIEWS.map((_, n) => (
              <button key={n} type="button" onClick={() => setI(n)} aria-label={`Show review ${n + 1}`} className={`h-2 rounded-full transition-all ${n === i ? 'w-6 bg-matcha-dark' : 'w-2 bg-matcha-dark/25'}`} />
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
