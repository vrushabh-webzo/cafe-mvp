import { Link } from 'react-router-dom'
import { Facebook, Instagram, Leaf, Pin, Youtube } from 'lucide-react'
import { BRAND } from '../../lib/config'

const LINKS = [
  ['Home', '/'], ['Menu', '/menu'], ['About', '/about'], ['Gallery', '/#gallery'], ['Reviews', '/#reviews'], ['Contact', '/contact'],
]
const SOCIAL = [[Instagram, 'Instagram'], [Facebook, 'Facebook'], [Youtube, 'YouTube'], [Pin, 'Pinterest']]

export function SiteFooter() {
  return (
    <footer className="border-t border-matcha-dark/10 px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 lg:flex-row lg:justify-between">
        <Link to="/" className="flex items-center gap-2 font-display text-lg font-semibold text-matcha-dark"><Leaf className="h-7 w-7" strokeWidth={1.5} />{BRAND.name}</Link>
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
          {LINKS.map(([l, to]) => <Link key={l} to={to} className="nav-link-underline">{l}</Link>)}
        </nav>
        <div className="flex gap-3">
          {SOCIAL.map(([Icon, label]) => (
            <a key={label} href="#" aria-label={label} className="text-ink transition hover:-translate-y-0.5 hover:text-matcha-dark"><Icon className="h-5 w-5" /></a>
          ))}
        </div>
        <p className="text-xs text-ink/60">&copy; 2026 {BRAND.name}. All rights reserved.</p>
      </div>
    </footer>
  )
}
