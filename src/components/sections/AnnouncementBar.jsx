import { ANNOUNCEMENT_ITEMS } from '../../data/home'

export function AnnouncementBar() {
  const repeated = [...ANNOUNCEMENT_ITEMS, ...ANNOUNCEMENT_ITEMS]

  return (
    <div
      aria-label="Cafe hours and daily offer"
      className="relative mt-20 overflow-hidden bg-matcha-light/65 py-2.5 text-fluid-sm text-ink"
    >
      <div className="announcement-track flex w-max items-center gap-10 whitespace-nowrap">
        {repeated.map((item, idx) => (
          <span key={`${item}-${idx}`} className="inline-flex items-center gap-10">
            <span className="font-medium text-ink/85">{item}</span>
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-apricot" />
          </span>
        ))}
      </div>
    </div>
  )
}
