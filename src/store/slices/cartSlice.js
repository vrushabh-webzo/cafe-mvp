import { createSlice } from '@reduxjs/toolkit'

const STORAGE_KEY = 'matcha_cream_cart'

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveCart(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

const initialState = {
  items: loadCart(),
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action) {
      const product = action.payload
      const qtyToAdd = product.quantity || 1
      const existing = state.items.find((item) => item.id === product.id)
      if (existing) {
        existing.quantity += qtyToAdd
      } else {
        state.items.push({
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          category: product.category,
          quantity: qtyToAdd,
        })
      }
      saveCart(state.items)
    },
    removeItem(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload)
      saveCart(state.items)
    },
    setQty(state, action) {
      const { id, quantity } = action.payload
      if (quantity <= 0) {
        state.items = state.items.filter((item) => item.id !== id)
      } else {
        const existing = state.items.find((item) => item.id === id)
        if (existing) existing.quantity = quantity
      }
      saveCart(state.items)
    },
    clearCart(state) {
      state.items = []
      saveCart(state.items)
    },
  },
})

export const { addItem, removeItem, setQty, clearCart } = cartSlice.actions

export const selectCartItems = (state) => state.cart.items
export const selectCartCount = (state) =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0)
export const selectCartSubtotal = (state) =>
  state.cart.items.reduce((total, item) => total + item.price * item.quantity, 0)
export const selectCartTotal = (state) => selectCartSubtotal(state)

export default cartSlice.reducer
