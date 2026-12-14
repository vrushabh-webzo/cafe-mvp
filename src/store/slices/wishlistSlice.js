import { createSlice } from '@reduxjs/toolkit'

const STORAGE_KEY = 'matcha_cream_wishlist'

function loadWishlist() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveWishlist(ids) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
  } catch {
    // Ignore storage errors
  }
}

const initialState = {
  ids: loadWishlist(),
}

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    toggleWishlistItem(state, action) {
      const id = action.payload
      if (state.ids.includes(id)) {
        state.ids = state.ids.filter((itemId) => itemId !== id)
      } else {
        state.ids.push(id)
      }
      saveWishlist(state.ids)
    },
  },
})

export const { toggleWishlistItem } = wishlistSlice.actions
export const selectWishlistIds = (state) => state.wishlist.ids

export default wishlistSlice.reducer
