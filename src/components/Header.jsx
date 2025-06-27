import { ShoppingCart, Leaf } from 'lucide-react'
import { useCart, useAppDispatch } from '../store/hooks'
import { toggleCart } from '../store/slices/cartSlice'

const Header = () => {
  const dispatch = useAppDispatch()
  const { totalItems } = useCart()

  const handleCartClick = () => {
    dispatch(toggleCart())
  }

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <Leaf className="logo-icon" />
          <span className="logo-text">PlantShop</span>
        </div>
        
        <nav className="nav">
          <a href="#home">Inicio</a>
          <a href="#plants">Plantas</a>
          <a href="#care">Cuidados</a>
          <a href="#contact">Contacto</a>
        </nav>
        
        <button className="cart-button" onClick={handleCartClick}>
          <ShoppingCart className="cart-icon" />
          {totalItems > 0 && (
            <span className="cart-badge">{totalItems}</span>
          )}
        </button>
      </div>
    </header>
  )
}

export default Header
