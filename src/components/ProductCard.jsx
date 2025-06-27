import { Plus, Sun, Droplets, Heart } from 'lucide-react'
import { useAppDispatch, useUser } from '../store/hooks'
import { addToCart } from '../store/slices/cartSlice'
import { toggleWishlist } from '../store/slices/userSlice'
import { addToast } from '../store/slices/uiSlice'

const ProductCard = ({ product }) => {
  const dispatch = useAppDispatch()
  const { wishlist } = useUser()
  
  const isInWishlist = wishlist.includes(product.id)

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Fácil': return '#22c55e'
      case 'Intermedio': return '#f59e0b'
      case 'Difícil': return '#ef4444'
      default: return '#6b7280'
    }
  }

  const handleAddToCart = () => {
    dispatch(addToCart(product))
    dispatch(addToast({
      type: 'success',
      message: `${product.name} agregado al carrito`,
      duration: 2000
    }))
  }

  const handleToggleWishlist = () => {
    dispatch(toggleWishlist(product.id))
    dispatch(addToast({
      type: 'info',
      message: isInWishlist 
        ? `${product.name} removido de favoritos`
        : `${product.name} agregado a favoritos`,
      duration: 2000
    }))
  }

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img 
          src={product.image} 
          alt={product.name}
          className="product-image"
        />
        <div className="product-badge">
          <span 
            className="difficulty-badge"
            style={{ backgroundColor: getDifficultyColor(product.difficulty) }}
          >
            {product.difficulty}
          </span>
        </div>
        <button 
          className={`wishlist-btn ${isInWishlist ? 'active' : ''}`}
          onClick={handleToggleWishlist}
        >
          <Heart className="heart-icon" />
        </button>
      </div>
      
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        
        <div className="product-details">
          <div className="detail-item">
            <Sun className="detail-icon" />
            <span>{product.light}</span>
          </div>
          <div className="detail-item">
            <Droplets className="detail-icon" />
            <span>{product.water}</span>
          </div>
        </div>
        
        <div className="product-footer">
          <span className="product-price">${product.price}</span>
          <button 
            className="add-to-cart-btn"
            onClick={handleAddToCart}
          >
            <Plus className="btn-icon" />
            Agregar
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
