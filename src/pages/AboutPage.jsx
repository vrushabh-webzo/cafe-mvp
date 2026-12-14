import { StorySection } from '../components/sections/StorySection'
import { WhyChooseUsSection } from '../components/sections/WhyChooseUsSection'
import { Reveal } from '../components/ui/Reveal'
import { SkeletonImage } from '../components/ui/SkeletonImage'

const SOURCING = [
  { title: 'House blend', text: 'Single-origin beans, roasted in small batches every Tuesday.' },
  { title: 'Matcha', text: 'Stone-ground Uji matcha, whisked to order.' },
  { title: 'Local suppliers', text: 'We work with independent Pacific Northwest roasters.' },
]

// Add your real team. Put photos in public/images and set photo: '/images/name.jpg'
const TEAM = [
  { name: 'Your name', role: 'Founder', photo: '' },
  { name: 'Your name', role: 'Head Barista', photo: '' },
  { name: 'Your name', role: 'Baker', photo: '' },
]

export default function AboutPage() {
  return (
    <div>
      <header className="mx-auto max-w-7xl px-5 pt-40 sm:px-8">
        <p className="text-sm font-medium tracking-[0.14em] text-matcha-dark">ABOUT US</p>
        <h1 className="mt-3 text-fluid-h1 font-semibold text-ink">Our Story</h1>
      </header>

      <StorySection />

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
        <Reveal className="rounded-card-lg bg-matcha-dark px-6 py-10 text-cream md:px-10">
          <h2 className="text-fluid-h2 font-semibold">What&rsquo;s in Your Cup</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {SOURCING.map((item) => (
              <div key={item.title}>
                <h3 className="text-fluid-h3 font-medium text-apricot">{item.title}</h3>
                <p className="mt-2 text-fluid-sm text-cream/85">{item.text}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <WhyChooseUsSection />

      <section className="mx-auto max-w-7xl px-5 py-20 text-center sm:px-8">
        <h2 className="text-fluid-h2 font-semibold text-ink">Meet the Team</h2>
        <ul className="mt-10 grid gap-8 sm:grid-cols-3">
          {TEAM.map((person) => (
            <li key={person.role} className="flex flex-col items-center">
              {person.photo ? (
                <SkeletonImage src={person.photo} alt={person.name} className="h-40 w-40 rounded-full" />
              ) : (
                <div className="grid h-40 w-40 place-items-center rounded-full bg-matcha-light text-sm text-matcha-dark">
                  Add photo
                </div>
              )}
              <h3 className="mt-4 text-lg font-medium text-ink">{person.name}</h3>
              <p className="text-sm text-ink/70">{person.role}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}