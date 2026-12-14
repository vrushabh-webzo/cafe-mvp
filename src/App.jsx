import { Suspense, lazy } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Layout } from './components/layout/Layout'
import { Preloader } from './components/layout/Preloader'
import { usePrefersReducedMotion } from './hooks/useMediaQuery'

const HomePage = lazy(() => import('./pages/HomePage'))
const MenuPage = lazy(() => import('./pages/MenuPage'))
const DeliveryPage = lazy(() => import('./pages/DeliveryPage'))
const CartPage = lazy(() => import('./pages/CartPage'))
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'))
const OrderSuccessPage = lazy(() => import('./pages/OrderSuccessPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const WishlistPage = lazy(() => import('./pages/WishlistPage'))
const GalleryPage = lazy(() => import('./pages/GalleryPage'))
const ReviewsPage = lazy(() => import('./pages/ReviewsPage'))

function PageFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-5 pt-24">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-matcha-light border-t-matcha" />
    </div>
  )
}

function AnimatedRoutes() {
  const location = useLocation()
  const reducedMotion = usePrefersReducedMotion()

  return (
    <Layout>
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.2, ease: 'easeOut' }}
        >
          {!reducedMotion && (
            <motion.div
              aria-hidden="true"
              initial={{ scaleY: 1 }}
              animate={{ scaleY: 0 }}
              exit={{ scaleY: 1 }}
              transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
              style={{ transformOrigin: 'top' }}
              className="pointer-events-none fixed inset-0 z-50 bg-matcha"
            />
          )}

          <Suspense fallback={<PageFallback />}>
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/menu" element={<MenuPage />} />
              <Route path="/delivery" element={<DeliveryPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/order-success" element={<OrderSuccessPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/reviews" element={<ReviewsPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
            </Routes>
          </Suspense>
        </motion.div>
      </AnimatePresence>
    </Layout>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Preloader />
      <AnimatedRoutes />
    </BrowserRouter>
  )
}
