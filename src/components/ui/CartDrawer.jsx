import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import {
  removeItem,
  selectCartItems,
  selectCartSubtotal,
  setQty,
} from '../../store/slices/cartSlice'
import { setCartDrawerOpen } from '../../store/slices/uiSlice'
import { formatPrice } from '../../lib/config'
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery'
import { Button } from './Button'
import { SkeletonImage } from './SkeletonImage'

export function CartDrawer() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const isOpen = useSelector((state) => state.ui.cartDrawerOpen)
  const items = useSelector(selectCartItems)
  const subtotal = useSelector(selectCartSubtotal)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (!isOpen) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') dispatch(setCartDrawerOpen(false))
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, dispatch])

  const handleCheckout = () => {
    dispatch(setCartDrawerOpen(false))
    navigate('/checkout')
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping basket">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.25 }}
            onClick={() => dispatch(setCartDrawerOpen(false))}
            className="fixed inset-0 bg-ink/25 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: reducedMotion ? 0 : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: reducedMotion ? 0 : '100%' }}
            transition={{ duration: reducedMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-cream shadow-elevated"
          >
            <div className="flex items-center justify-between px-6 py-5 shadow-soft">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-matcha" strokeWidth={1.75} />
                <h2 className="font-display text-xl font-medium text-ink">Your basket</h2>
              </div>
              <button
                type="button"
                onClick={() => dispatch(setCartDrawerOpen(false))}
                aria-label="Close basket"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-ink/70 transition-colors hover:bg-matcha-light/60 hover:text-ink"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-matcha-light/60 text-matcha">
                    <ShoppingBag className="h-6 w-6" strokeWidth={1.75} />
                  </div>
                  <p className="font-display text-lg font-medium text-ink">Your basket is empty</p>
                  <p className="mt-1.5 text-sm text-ink/65">
                    Add a fresh pour-over or pastry from the menu to begin.
                  </p>
                  <Button
                    to="/menu"
                    onClick={() => dispatch(setCartDrawerOpen(false))}
                    className="mt-6"
                  >
                    Browse menu
                  </Button>
                </div>
              ) : (
                <motion.ul
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: {},
                    visible: {
                      transition: { staggerChildren: reducedMotion ? 0 : 0.05 },
                    },
                  }}
                  className="space-y-4"
                >
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.li
                        key={item.id}
                        layout={!reducedMotion}
                        variants={{
                          hidden: { opacity: 0, x: reducedMotion ? 0 : 18 },
                          visible: { opacity: 1, x: 0 },
                        }}
                        exit={{ opacity: 0, x: reducedMotion ? 0 : 20 }}
                        transition={{ duration: reducedMotion ? 0 : 0.25 }}
                        className="flex gap-4 rounded-card-sm bg-white/60 p-3 shadow-soft"
                      >
                        <SkeletonImage
                          src={item.image}
                          alt={item.name}
                          className="h-20 w-20 shrink-0 rounded-2xl"
                        />
                        <div className="flex flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h3 className="font-display text-base font-medium text-ink">
                                {item.name}
                              </h3>
                              <p className="text-xs text-ink/60">{item.category}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => dispatch(removeItem(item.id))}
                              aria-label={`Remove ${item.name}`}
                              className="rounded-full p-1 text-ink/50 transition-colors hover:bg-matcha-light/50 hover:text-ink"
                            >
                              <Trash2 className="h-4 w-4" strokeWidth={1.75} />
                            </button>
                          </div>

                          <div className="mt-2 flex items-center justify-between">
                            <div className="inline-flex items-center gap-2 rounded-full bg-cream px-2 py-1 shadow-soft">
                              <button
                                type="button"
                                onClick={() =>
                                  dispatch(setQty({ id: item.id, quantity: item.quantity - 1 }))
                                }
                                aria-label={`Decrease ${item.name} quantity`}
                                className="inline-flex h-6 w-6 items-center justify-center rounded-full text-ink/80 transition-colors hover:bg-matcha-light/70"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="min-w-[1.25rem] text-center text-xs font-medium text-ink">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  dispatch(setQty({ id: item.id, quantity: item.quantity + 1 }))
                                }
                                aria-label={`Increase ${item.name} quantity`}
                                className="inline-flex h-6 w-6 items-center justify-center rounded-full text-ink/80 transition-colors hover:bg-matcha-light/70"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <span className="text-sm font-semibold text-ink">
                              {formatPrice(item.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </motion.ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="bg-cream/90 px-6 py-5 shadow-header">
                <div className="mb-4 flex items-center justify-between text-sm">
                  <span className="text-ink/70">Subtotal</span>
                  <span className="font-display text-lg font-semibold text-ink">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <div className="flex gap-3">
                  <Button
                    variant="secondary"
                    to="/cart"
                    onClick={() => dispatch(setCartDrawerOpen(false))}
                    className="flex-1"
                  >
                    View basket
                  </Button>
                  <Button onClick={handleCheckout} className="flex-1">
                    Checkout
                  </Button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
