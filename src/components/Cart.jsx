import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react'
import { useCart, useAppDispatch } from '../store/hooks'
import { removeFromCart, updateQuantity, closeCart, clearCart } from '../store/slices/cartSlice'
import { addToast } from '../store/slices/uiSlice'

const Cart = () => {
  const dispatch = useAppDispatch()
  const { items, totalPrice, totalItems, shippingCost, freeShippingThreshold } = useCart()

  const handleClose = () => {
    dispatch(closeCart())
  }

  const handleRemoveItem = (productId) => {
    dispatch(removeFromCart(productId))
    dispatch(addToast({
      type: 'info',
      message: 'Producto eliminado del carrito'
    }))
  }

  const handleUpdateQuantity = (productId, quantity) => {
    dispatch(updateQuantity({ productId, quantity }))
  }

  const handleClearCart = () => {
    dispatch(clearCart())
    dispatch(addToast({
      type: 'info',
      message: 'Carrito vaciado'
    }))
  }

  const handleCheckout = () => {
    dispatch(addToast({
      type: 'success',
      message: '¡Compra realizada con éxito!'
    }))
    dispatch(clearCart())
    dispatch(closeCart())
  }

  const remainingForFreeShipping = freeShippingThreshold - totalPrice

  if (items.length === 0) {
    return (
      <div className="cart-overlay">
        <div className="cart">
          <div className="cart-header">
            <h2>Carrito de Compras</h2>
            <button className="close-btn" onClick={handleClose}>
              <X />
            </button>
          </div>
          <div className="cart-empty">
            <ShoppingBag className="empty-cart-icon" />
            <p>Tu carrito está vacío</p>
            <button className="continue-shopping" onClick={handleClose}>
              Continuar comprando
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="cart-overlay">
      <div className="cart">
        <div className="cart-header">
          <h2>Carrito de Compras ({totalItems} productos)</h2>
          <div className="cart-header-actions">
            <button className="clear-cart-btn" onClick={handleClearCart}>
              Vaciar
            </button>
            <button className="close-btn" onClick={handleClose}>
              <X />
            </button>
          </div>
        </div>
        
        {remainingForFreeShipping > 0 && (
          <div className="free-shipping-banner">
            <p>¡Agrega ${remainingForFreeShipping.toFixed(2)} más para envío gratis!</p>
            <div className="progress-bar">
              <div 
                className="progress-fill"
                style={{ width: `${(totalPrice / freeShippingThreshold) * 100}%` }}
              ></div>
            </div>
          </div>
        )}
        
        <div className="cart-items">
          {items.map(item => (
            <div key={item.id} className="cart-item">
              <img 
                src={item.image} 
                alt={item.name}
                className="cart-item-image"
              />
              <div className="cart-item-info">
                <h4>{item.name}</h4>
                <p className="cart-item-price">${item.price}</p>
              </div>
              
              <div className="quantity-controls">
                <button 
                  className="quantity-btn"
                  onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                >
                  <Minus />
                </button>
                <span className="quantity">{item.quantity}</span>
                <button 
                  className="quantity-btn"
                  onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                >
                  <Plus />
                </button>
              </div>
              
              <div className="cart-item-total">
                ${(item.price * item.quantity).toFixed(2)}
              </div>
              
              <button 
                className="remove-btn"
                onClick={() => handleRemoveItem(item.id)}
              >
                <Trash2 />
              </button>
            </div>
          ))}
        </div>
        
        <div className="cart-footer">
          <div className="cart-summary">
            <div className="summary-line">
              <span>Subtotal:</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <div className="summary-line">
              <span>Envío:</span>
              <span>{shippingCost === 0 ? 'Gratis' : `$${shippingCost.toFixed(2)}`}</span>
            </div>
            <div className="summary-line total">
              <strong>Total: ${(totalPrice + shippingCost).toFixed(2)}</strong>
            </div>
          </div>
          <button className="checkout-btn" onClick={handleCheckout}>
            Proceder al Pago
          </button>
        </div>
      </div>
    </div>
  )
}

export default Cart
