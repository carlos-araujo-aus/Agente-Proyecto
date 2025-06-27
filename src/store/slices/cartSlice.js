import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
  isOpen: false,
  totalItems: 0,
  totalPrice: 0,
  shippingCost: 0,
  freeShippingThreshold: 100
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload
      const existingItem = state.items.find(item => item.id === product.id)
      
      if (existingItem) {
        existingItem.quantity += 1
      } else {
        state.items.push({ ...product, quantity: 1 })
      }
      
      cartSlice.caseReducers.calculateTotals(state)
    },
    removeFromCart: (state, action) => {
      const productId = action.payload
      state.items = state.items.filter(item => item.id !== productId)
      cartSlice.caseReducers.calculateTotals(state)
    },
    updateQuantity: (state, action) => {
      const { productId, quantity } = action.payload
      
      if (quantity === 0) {
        state.items = state.items.filter(item => item.id !== productId)
      } else {
        const item = state.items.find(item => item.id === productId)
        if (item) {
          item.quantity = quantity
        }
      }
      
      cartSlice.caseReducers.calculateTotals(state)
    },
    clearCart: (state) => {
      state.items = []
      cartSlice.caseReducers.calculateTotals(state)
    },
    toggleCart: (state) => {
      state.isOpen = !state.isOpen
    },
    openCart: (state) => {
      state.isOpen = true
    },
    closeCart: (state) => {
      state.isOpen = false
    },
    calculateTotals: (state) => {
      state.totalItems = state.items.reduce((total, item) => total + item.quantity, 0)
      state.totalPrice = state.items.reduce((total, item) => total + (item.price * item.quantity), 0)
      
      // Calcular costo de envío
      if (state.totalPrice >= state.freeShippingThreshold) {
        state.shippingCost = 0
      } else if (state.totalPrice > 0) {
        state.shippingCost = 9.99
      } else {
        state.shippingCost = 0
      }
    },
    applyDiscount: (state, action) => {
      const { code, percentage } = action.payload
      // Aquí se podría implementar lógica de cupones de descuento
      // Por ahora es un placeholder
      console.log(`Aplicando descuento: ${code} - ${percentage}%`)
    }
  }
})

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  toggleCart,
  openCart,
  closeCart,
  calculateTotals,
  applyDiscount
} = cartSlice.actions

export default cartSlice.reducer
