import { HOURS } from '../../lib/config'

export function AnnouncementBar() {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })

  return (
    <div
      aria-label="Today's hours and offer"
      className=" flex flex-wrap items-center justify-center gap-x-3 gap-y-1 bg-matcha-light px-5 py-1.5 text-center text-fluid-sm text-ink"
    >
      <span className="font-semibold">{today}: {HOURS.open} – {HOURS.close}</span>
      <span aria-hidden="true" className="h-1.5 w-1.5 roundhidden sm:inlineed-full bg-apricot" />
      <span className="hidden sm:inline">Free cardamom bun with any pour-over before 9:30 AM</span>
    </div>
  )
}
