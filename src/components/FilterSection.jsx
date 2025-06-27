import { Search, Filter, SortAsc } from 'lucide-react'
import { useProducts, useAppDispatch } from '../store/hooks'
import { setSearchTerm, setSelectedCategory, setSortBy } from '../store/slices/productsSlice'

const FilterSection = () => {
  const dispatch = useAppDispatch()
  const { categories, selectedCategory, searchTerm, sortBy } = useProducts()

  const handleSearchChange = (e) => {
    dispatch(setSearchTerm(e.target.value))
  }

  const handleCategoryChange = (category) => {
    dispatch(setSelectedCategory(category))
  }

  const handleSortChange = (e) => {
    dispatch(setSortBy(e.target.value))
  }

  return (
    <section className="filter-section">
      <div className="filter-container">
        {/* Búsqueda */}
        <div className="search-box">
          <Search className="search-icon" />
          <input
            type="text"
            placeholder="Buscar plantas..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="search-input"
          />
        </div>

        {/* Filtros por categoría */}
        <div className="category-filters">
          <Filter className="filter-icon" />
          <div className="category-buttons">
            {categories.map(category => (
              <button
                key={category}
                className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => handleCategoryChange(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Ordenamiento */}
        <div className="sort-section">
          <SortAsc className="sort-icon" />
          <select
            value={sortBy}
            onChange={handleSortChange}
            className="sort-select"
          >
            <option value="name">Ordenar por nombre</option>
            <option value="price-low">Precio: menor a mayor</option>
            <option value="price-high">Precio: mayor a menor</option>
          </select>
        </div>
      </div>
    </section>
  )
}

export default FilterSection
