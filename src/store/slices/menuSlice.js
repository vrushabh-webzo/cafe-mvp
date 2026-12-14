import { createSlice } from '@reduxjs/toolkit'
import { PRODUCTS } from '../../data/products'

const initialState = {
  products: PRODUCTS,
  activeCategory: 'All',
  searchQuery: '',
}

const menuSlice = createSlice({
  name: 'menu',
  initialState,
  reducers: {
    setActiveCategory(state, action) {
      state.activeCategory = action.payload
    },
    setSearchQuery(state, action) {
      state.searchQuery = action.payload
    },
  },
})

export const { setActiveCategory, setSearchQuery } = menuSlice.actions

export const selectAllProducts = (state) => state.menu.products
export const selectActiveCategory = (state) => state.menu.activeCategory
export const selectSearchQuery = (state) => state.menu.searchQuery

export default menuSlice.reducer
