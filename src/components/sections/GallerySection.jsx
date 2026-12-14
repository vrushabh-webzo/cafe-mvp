import { Reveal } from '../ui/Reveal'
import { SkeletonImage } from '../ui/SkeletonImage'

const url = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=700&q=80`

const PHOTOS = [
  { id: '1554118811-1e0d58224f24', alt: 'Café interior' },
  { id: '1495474472287-4d71bcdd2085', alt: 'Pour-over coffee' },
  { id: '1509042239860-f550ce710b93', alt: 'Latte art' },
  { id: '1509440159596-0249088772ff', alt: 'Fresh bakes' },
  { id: '1541519227354-08fa5d50c44d', alt: 'Toast on a plate' },
  { id: '1515823064-d6e0c04616a7', alt: 'Matcha latte' },
]

export function GallerySection() {
  return (
    <section id="gallery" className="scroll-mt-20 px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="text-sm font-medium tracking-[0.14em] text-matcha-dark">GALLERY</p>
          <h2 className="mt-3 text-fluid-h2 font-semibold text-ink">A Look Inside</h2>
        </Reveal>
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-3">
          {PHOTOS.map((p) => (
            <SkeletonImage key={p.id} src={url(p.id)} alt={p.alt} className="aspect-[4/3] rounded-card shadow-soft" />
          ))}
        </div>
      </div>
    </section>
  )
}
