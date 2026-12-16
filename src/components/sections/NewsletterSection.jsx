import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Leaf } from 'lucide-react'
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery'

export function NewsletterSection() {
  const reducedMotion = usePrefersReducedMotion()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Enter a valid email address.')
    setError('')
    setDone(true)
  }

  return (
    <section className="px-5 pb-20 pt-8 sm:px-8">
      <motion.div initial={reducedMotion ? false : { opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} whileHover={reducedMotion ? undefined : { y: -4 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 90, damping: 14 }} className="relative mx-auto flex max-w-7xl flex-col gap-6 overflow-hidden rounded-card-lg bg-matcha-dark px-6 py-8 text-cream shadow-card transition-shadow hover:shadow-elevated md:flex-row md:items-center md:px-10">
        <Leaf aria-hidden="true" className="hidden h-16 w-16 shrink-0 text-cream/40 md:block" strokeWidth={1} />
        <div className="md:max-w-xs">
          <h2 className="text-fluid-h3 font-medium">Stay in the Loop</h2>
          <p className="mt-1 text-sm text-cream/80">Get updates on new drinks, offers and more!</p>
        </div>
        <form onSubmit={submit} noValidate className="flex-1 md:pr-40">
          <div className="flex flex-col overflow-hidden rounded-card bg-cream sm:flex-row sm:rounded-full">
            <label htmlFor="nl-email" className="sr-only">Your email address</label>
            <input id="nl-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" disabled={done} className="min-w-0 flex-1 bg-transparent px-5 py-3 text-sm text-ink placeholder:text-ink/50 focus:outline-none" />
            <button type="submit" disabled={done} className="flex items-center justify-center gap-2 bg-apricot px-6 py-3 text-sm font-medium text-ink transition hover:brightness-95">
              {done ? <><Check className="h-4 w-4" /> You&rsquo;re in!</> : 'Subscribe →'}
            </button>
          </div>
          {error && <p role="alert" className="mt-2 text-sm text-apricot">{error}</p>}
        </form>
        <img src="https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=400&q=80" alt="" loading="lazy" className="hidden h-40 w-40 rounded-full object-cover md:absolute md:-bottom-6 md:right-6 md:block" />
      </motion.div>
    </section>
  )
}
