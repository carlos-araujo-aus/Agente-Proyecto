import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  theme: 'light', // 'light' | 'dark'
  sidebarOpen: false,
  notifications: [],
  loading: {
    global: false,
    cart: false,
    products: false
  },
  modals: {
    productDetail: {
      isOpen: false,
      productId: null
    },
    checkout: {
      isOpen: false
    }
  },
  toasts: []
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setTheme: (state, action) => {
      state.theme = action.payload
    },
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen
    },
    openSidebar: (state) => {
      state.sidebarOpen = true
    },
    closeSidebar: (state) => {
      state.sidebarOpen = false
    },
    setLoading: (state, action) => {
      const { type, isLoading } = action.payload
      state.loading[type] = isLoading
    },
    openModal: (state, action) => {
      const { modalType, data } = action.payload
      state.modals[modalType].isOpen = true
      if (data) {
        Object.assign(state.modals[modalType], data)
      }
    },
    closeModal: (state, action) => {
      const modalType = action.payload
      state.modals[modalType].isOpen = false
      // Reset modal data
      if (modalType === 'productDetail') {
        state.modals.productDetail.productId = null
      }
    },
    addNotification: (state, action) => {
      const notification = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        ...action.payload
      }
      state.notifications.unshift(notification)
      
      // Mantener solo las últimas 10 notificaciones
      if (state.notifications.length > 10) {
        state.notifications = state.notifications.slice(0, 10)
      }
    },
    removeNotification: (state, action) => {
      const notificationId = action.payload
      state.notifications = state.notifications.filter(
        notification => notification.id !== notificationId
      )
    },
    clearNotifications: (state) => {
      state.notifications = []
    },
    addToast: (state, action) => {
      const toast = {
        id: Date.now(),
        type: 'info', // 'success' | 'error' | 'warning' | 'info'
        duration: 3000,
        ...action.payload
      }
      state.toasts.push(toast)
    },
    removeToast: (state, action) => {
      const toastId = action.payload
      state.toasts = state.toasts.filter(toast => toast.id !== toastId)
    }
  }
})

export const {
  setTheme,
  toggleSidebar,
  openSidebar,
  closeSidebar,
  setLoading,
  openModal,
  closeModal,
  addNotification,
  removeNotification,
  clearNotifications,
  addToast,
  removeToast
} = uiSlice.actions

export default uiSlice.reducer
