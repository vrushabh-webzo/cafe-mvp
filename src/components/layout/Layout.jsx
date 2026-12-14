import { useLocation } from 'react-router-dom'
import { Header } from './Header'
import { SiteFooter } from './SiteFooter'
import { ScrollProgress } from './ScrollProgress'
import { CartDrawer } from '../ui/CartDrawer'
import { ToastContainer } from '../ui/Toast'
import { useLenis } from '../../hooks/useLenis'
import { useHashScroll } from '../../hooks/useHashScroll'

export function Layout({ children }) {
  const location = useLocation()
  useLenis(location.pathname)
  useHashScroll()
  return (
    <div className="relative min-h-screen bg-cream text-ink">
      <ScrollProgress />
      
      <div className="grain-overlay" aria-hidden="true" />
      <Header />
      <main id="main-content" className="relative">
        {children}
      </main>
      <SiteFooter />
      <CartDrawer />
      <ToastContainer />
    </div>
  )
}
