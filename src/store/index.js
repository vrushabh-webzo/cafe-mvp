import { configureStore } from '@reduxjs/toolkit'
import cartReducer from './slices/cartSlice'
import menuReducer from './slices/menuSlice'
import wishlistReducer from './slices/wishlistSlice'
import uiReducer from './slices/uiSlice'

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    menu: menuReducer,
    wishlist: wishlistReducer,
    ui: uiReducer,
  },
})
