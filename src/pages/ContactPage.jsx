import { Bus, Car, Mail, MapPin, Phone } from 'lucide-react'
import { BRAND, HOURS } from '../lib/config'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const ADDRESS = encodeURIComponent(BRAND.address)
const INPUT = 'mt-1 w-full rounded-card-sm border border-matcha-dark/20 bg-cream px-4 py-3 text-sm text-ink'

// Replace with your real parking and transit details
const TRAVEL = [
  { icon: Car, title: 'Parking', text: 'Add your parking details here.' },
  { icon: Bus, title: 'Transit', text: 'Add the nearest bus or train stop here.' },
]

export default function ContactPage() {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })

  const sendEmail = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`Message from ${data.get('name')}`)
    const body = encodeURIComponent(`${data.get('message')}\n\nReply to: ${data.get('email')}`)
    window.location.href = `mailto:${BRAND.email}?subject=${subject}&body=${body}`
  }

  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 pt-40 sm:px-8">
      <p className="text-sm font-medium tracking-[0.14em] text-matcha-dark">CONTACT</p>
      <h1 className="mt-3 text-fluid-h1 font-semibold text-ink">Visit &amp; Contact</h1>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="rounded-card bg-cream-deep p-6 shadow-card">
          <p className="flex gap-3 text-ink"><MapPin className="h-5 w-5 shrink-0 text-matcha-dark" />{BRAND.address}</p>
          <a href={`tel:${BRAND.phone.replace(/[^+\d]/g, '')}`} className="mt-3 flex gap-3 text-ink hover:text-matcha-dark">
            <Phone className="h-5 w-5 shrink-0 text-matcha-dark" />{BRAND.phone}
          </a>
          <a href={`mailto:${BRAND.email}`} className="mt-3 flex gap-3 break-all text-ink hover:text-matcha-dark">
            <Mail className="h-5 w-5 shrink-0 text-matcha-dark" />{BRAND.email}
          </a>

          <h2 className="mt-8 text-fluid-h3 font-medium text-ink">Opening Hours</h2>
          <ul className="mt-3">
            {DAYS.map((day) => (
              <li key={day} className={`flex justify-between gap-4 rounded-full px-3 py-1.5 text-sm ${day === today ? 'bg-matcha-light font-semibold' : ''}`}>
                <span>{day}</span>
                <span>{HOURS.open} – {HOURS.close}</span>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={sendEmail} className="rounded-card bg-cream-deep p-6 shadow-card">
          <h2 className="text-fluid-h3 font-medium text-ink">Send a Message</h2>
          <label className="mt-5 block text-sm font-medium">Name<input name="name" required className={INPUT} /></label>
          <label className="mt-4 block text-sm font-medium">Email<input name="email" type="email" required className={INPUT} /></label>
          <label className="mt-4 block text-sm font-medium">Message<textarea name="message" rows={5} required className={INPUT} /></label>
          <button type="submit" className="mt-6 rounded-full bg-matcha-dark px-6 py-3 text-sm font-medium text-cream transition hover:bg-ink">
            Send Message →
          </button>
          <p className="mt-3 text-xs text-ink/60">This opens your email app to send the message.</p>
        </form>
      </div>

      <iframe title="Map to the café" src={`https://www.google.com/maps?q=${ADDRESS}&output=embed`} loading="lazy" className="mt-8 h-80 w-full rounded-card border-0 shadow-card" />
      <a href={`https://www.google.com/maps/dir/?api=1&destination=${ADDRESS}`} target="_blank" rel="noreferrer" className="mt-4 inline-flex rounded-full bg-matcha-dark px-6 py-3 text-sm font-medium text-cream transition hover:bg-ink">
        Get Directions →
      </a>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {TRAVEL.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex gap-4 rounded-card bg-matcha-light p-6">
            <Icon className="h-6 w-6 shrink-0 text-matcha-dark" />
            <div>
              <h2 className="text-lg font-medium text-ink">{title}</h2>
              <p className="text-sm text-ink/75">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
