import { createSlice } from '@reduxjs/toolkit'
import { plantsData } from '../../data/plants'

const initialState = {
  products: plantsData,
  filteredProducts: plantsData,
  categories: ['Todos', 'Interior', 'Suculenta', 'Cactus'],
  selectedCategory: 'Todos',
  searchTerm: '',
  sortBy: 'name', // 'name', 'price-low', 'price-high'
  loading: false,
  error: null
}

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload
      productsSlice.caseReducers.filterProducts(state)
    },
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload
      productsSlice.caseReducers.filterProducts(state)
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload
      productsSlice.caseReducers.sortProducts(state)
    },
    filterProducts: (state) => {
      let filtered = state.products

      // Filtrar por categoría
      if (state.selectedCategory !== 'Todos') {
        filtered = filtered.filter(product => 
          product.category === state.selectedCategory
        )
      }

      // Filtrar por término de búsqueda
      if (state.searchTerm) {
        filtered = filtered.filter(product =>
          product.name.toLowerCase().includes(state.searchTerm.toLowerCase()) ||
          product.description.toLowerCase().includes(state.searchTerm.toLowerCase())
        )
      }

      state.filteredProducts = filtered
      productsSlice.caseReducers.sortProducts(state)
    },
    sortProducts: (state) => {
      switch (state.sortBy) {
        case 'price-low':
          state.filteredProducts.sort((a, b) => a.price - b.price)
          break
        case 'price-high':
          state.filteredProducts.sort((a, b) => b.price - a.price)
          break
        case 'name':
        default:
          state.filteredProducts.sort((a, b) => a.name.localeCompare(b.name))
          break
      }
    },
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
    }
  }
})

export const {
  setSearchTerm,
  setSelectedCategory,
  setSortBy,
  filterProducts,
  sortProducts,
  setLoading,
  setError
} = productsSlice.actions

export default productsSlice.reducer
