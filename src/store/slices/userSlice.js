import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  user: null,
  isAuthenticated: false,
  profile: {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: ''
    },
    preferences: {
      newsletter: false,
      notifications: true,
      currency: 'USD',
      language: 'es'
    }
  },
  wishlist: [],
  orderHistory: [],
  loading: false,
  error: null
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    loginStart: (state) => {
      state.loading = true
      state.error = null
    },
    loginSuccess: (state, action) => {
      state.loading = false
      state.isAuthenticated = true
      state.user = action.payload
      state.error = null
    },
    loginFailure: (state, action) => {
      state.loading = false
      state.isAuthenticated = false
      state.user = null
      state.error = action.payload
    },
    logout: (state) => {
      state.isAuthenticated = false
      state.user = null
      state.profile = initialState.profile
      state.wishlist = []
      state.orderHistory = []
      state.error = null
    },
    updateProfile: (state, action) => {
      state.profile = { ...state.profile, ...action.payload }
    },
    updateAddress: (state, action) => {
      state.profile.address = { ...state.profile.address, ...action.payload }
    },
    updatePreferences: (state, action) => {
      state.profile.preferences = { ...state.profile.preferences, ...action.payload }
    },
    addToWishlist: (state, action) => {
      const productId = action.payload
      if (!state.wishlist.includes(productId)) {
        state.wishlist.push(productId)
      }
    },
    removeFromWishlist: (state, action) => {
      const productId = action.payload
      state.wishlist = state.wishlist.filter(id => id !== productId)
    },
    toggleWishlist: (state, action) => {
      const productId = action.payload
      if (state.wishlist.includes(productId)) {
        state.wishlist = state.wishlist.filter(id => id !== productId)
      } else {
        state.wishlist.push(productId)
      }
    },
    addToOrderHistory: (state, action) => {
      const order = {
        id: Date.now(),
        date: new Date().toISOString(),
        ...action.payload
      }
      state.orderHistory.unshift(order)
    },
    clearError: (state) => {
      state.error = null
    }
  }
})

export const {
  loginStart,
  loginSuccess,
  loginFailure,
  logout,
  updateProfile,
  updateAddress,
  updatePreferences,
  addToWishlist,
  removeFromWishlist,
  toggleWishlist,
  addToOrderHistory,
  clearError
} = userSlice.actions

export default userSlice.reducer
