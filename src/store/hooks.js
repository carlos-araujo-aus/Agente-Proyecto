import { useDispatch, useSelector } from 'react-redux'

// Hook personalizado para usar dispatch
export const useAppDispatch = () => useDispatch()

// Hook personalizado para usar selector con tipos
export const useAppSelector = (selector) => useSelector(selector)

// Hooks específicos para cada slice
export const useProducts = () => useAppSelector(state => state.products)
export const useCart = () => useAppSelector(state => state.cart)
export const useUI = () => useAppSelector(state => state.ui)
export const useUser = () => useAppSelector(state => state.user)
