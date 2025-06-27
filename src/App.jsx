import './App.css'
import Header from './components/Header'
import ProductGrid from './components/ProductGrid'
import Cart from './components/Cart'
import FilterSection from './components/FilterSection'
import Toast from './components/Toast'
import { useCart } from './store/hooks'

function App() {
  const { isOpen: showCart } = useCart()

  return (
    <div className="app">
      <Header />
      
      <main className="main-content">
        <section className="hero">
          <h1>🌱 PlantShop</h1>
          <p>Encuentra las plantas perfectas para tu hogar</p>
        </section>
        
        <FilterSection />
        <ProductGrid />
      </main>

      {showCart && <Cart />}
      <Toast />
    </div>
  )
}

export default App
