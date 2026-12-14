import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  mobileMenuOpen: false,
  cartDrawerOpen: false,
  lightbox: { open: false, src: '', alt: '' },
  preloaderDone: false,
  toasts: [],
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setMobileMenuOpen(state, action) {
      state.mobileMenuOpen = action.payload
    },
    toggleMobileMenu(state) {
      state.mobileMenuOpen = !state.mobileMenuOpen
    },
    setCartDrawerOpen(state, action) {
      state.cartDrawerOpen = action.payload
    },
    openLightbox(state, action) {
      state.lightbox = { open: true, ...action.payload }
    },
    closeLightbox(state) {
      state.lightbox = { open: false, src: '', alt: '' }
    },
    setPreloaderDone(state, action) {
      state.preloaderDone = action.payload
    },
    addToast(state, action) {
      const id = action.payload.id || `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
      state.toasts.push({
        id,
        title: action.payload.title,
        description: action.payload.description || '',
      })
    },
    dismissToast(state, action) {
      state.toasts = state.toasts.filter((toast) => toast.id !== action.payload)
    },
  },
})

export const {
  setMobileMenuOpen,
  toggleMobileMenu,
  setCartDrawerOpen,
  openLightbox,
  closeLightbox,
  setPreloaderDone,
  addToast,
  dismissToast,
} = uiSlice.actions

export default uiSlice.reducer
