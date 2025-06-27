import ProductCard from './ProductCard'
import { useProducts } from '../store/hooks'

const ProductGrid = () => {
  const { filteredProducts, loading } = useProducts()

  if (loading) {
    return (
      <section className="product-grid">
        <div className="loading">Cargando productos...</div>
      </section>
    )
  }

  return (
    <section className="product-grid">
      <h2>Nuestras Plantas</h2>
      {filteredProducts.length === 0 ? (
        <div className="no-products">
          <p>No se encontraron productos que coincidan con tu búsqueda.</p>
        </div>
      ) : (
        <div className="grid">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default ProductGrid
