import React, { useState } from 'react';
import { ProductCardV2 } from './ProductCard';

export const CatalogV2: React.FC = () => {
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'

  const products = Array(12).fill(null).map((_, i) => ({
    id: (i + 1).toString(),
    title: `Prenda Elegante ${i + 1}`,
    description: `Descripción única para esta pieza especial número ${i + 1}`,
    price: 300 + (i * 75),
  }));

  const filters = [
    { id: 'new', label: 'Nuevos Ingresos', icon: 'new_releases' },
    { id: 'sale', label: 'En Oferta', icon: 'local_fire_department' },
    { id: 'trending', label: 'Tendencia', icon: 'trending_up' },
    { id: 'exclusive', label: 'Exclusivos', icon: 'star' },
  ];

  const categories = [
    { id: 'all', label: 'Todas', icon: 'all_inclusive' },
    { id: 'blouses', label: 'Blusas', icon: 'checkroom' },
    { id: 'dresses', label: 'Vestidos', icon: 'woman' },
    { id: 'pants', label: 'Pantalones', icon: 'straighten' },
    { id: 'accessories', label: 'Accesorios', icon: 'styler' },
  ];

  const toggleFilter = (filterId: string) => {
    setSelectedFilters(prev =>
      prev.includes(filterId)
        ? prev.filter(id => id !== filterId)
        : [...prev, filterId]
    );
  };

  return (
    <div className="catalog-v2">
      {/* Encabezado */}
      <div className="catalog-v2-header">
        <div className="catalog-v2-header-content">
          <h1 className="catalog-v2-title">Explora Nuestro Universo de Moda</h1>
          <p className="catalog-v2-subtitle">
            Descubre piezas únicas que reflejan tu personalidad
          </p>
        </div>
      </div>

      {/* Filtros Principales */}
      <div className="catalog-v2-main-filters">
        <div className="catalog-v2-filters-scroll">
          {filters.map(filter => (
            <button
              key={filter.id}
              className={`catalog-v2-main-filter ${
                selectedFilters.includes(filter.id) ? 'active' : ''
              }`}
              onClick={() => toggleFilter(filter.id)}
            >
              <span className="material-symbols-outlined">{filter.icon}</span>
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Contenido Principal */}
      <div className="catalog-v2-content">
        {/* Sidebar de Filtros */}
        <aside className="catalog-v2-sidebar">
          <div className="catalog-v2-sidebar-section">
            <h3 className="catalog-v2-sidebar-title">
              <span className="material-symbols-outlined">category</span>
              Categorías
            </h3>
            <div className="catalog-v2-categories">
              {categories.map(category => (
                <button
                  key={category.id}
                  className="catalog-v2-category"
                >
                  <span className="material-symbols-outlined">{category.icon}</span>
                  {category.label}
                </button>
              ))}
            </div>
          </div>

          <div className="catalog-v2-sidebar-section">
            <h3 className="catalog-v2-sidebar-title">
              <span className="material-symbols-outlined">palette</span>
              Colores
            </h3>
            <div className="catalog-v2-colors">
              {['#F7D5E9', '#5C4B57', '#EC1380', '#FFFFFF', '#000000'].map(color => (
                <button
                  key={color}
                  className="catalog-v2-color"
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
          </div>

          <div className="catalog-v2-sidebar-section">
            <h3 className="catalog-v2-sidebar-title">
              <span className="material-symbols-outlined">straighten</span>
              Tallas
            </h3>
            <div className="catalog-v2-sizes">
              {['CH', 'M', 'G', 'XG', 'XXG'].map(size => (
                <button key={size} className="catalog-v2-size">
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="catalog-v2-sidebar-section">
            <h3 className="catalog-v2-sidebar-title">
              <span className="material-symbols-outlined">attach_money</span>
              Rango de Precio
            </h3>
            <div className="catalog-v2-price-range">
              <input type="range" min="0" max="2000" step="100" />
              <div className="catalog-v2-price-values">
                <span>$0</span>
                <span>$2000</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Productos */}
        <main className="catalog-v2-main">
          {/* Barra de Herramientas */}
          <div className="catalog-v2-toolbar">
            <div className="catalog-v2-toolbar-info">
              <span className="catalog-v2-product-count">
                {products.length} productos encontrados
              </span>
            </div>
            <div className="catalog-v2-toolbar-actions">
              <div className="catalog-v2-sort">
                <span className="material-symbols-outlined">sort</span>
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="catalog-v2-sort-select"
                >
                  <option value="featured">Destacados</option>
                  <option value="price-asc">Precio: Menor a Mayor</option>
                  <option value="price-desc">Precio: Mayor a Menor</option>
                  <option value="newest">Más Recientes</option>
                  <option value="popular">Más Populares</option>
                </select>
              </div>
              <div className="catalog-v2-view-toggle">
                <button 
                  className={`catalog-v2-view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                  onClick={() => setViewMode('grid')}
                >
                  <span className="material-symbols-outlined">grid_view</span>
                </button>
                <button 
                  className={`catalog-v2-view-btn ${viewMode === 'list' ? 'active' : ''}`}
                  onClick={() => setViewMode('list')}
                >
                  <span className="material-symbols-outlined">view_list</span>
                </button>
              </div>
            </div>
          </div>

          {/* Grid de Productos */}
          <div className={`catalog-v2-products ${viewMode === 'list' ? 'list-view' : ''}`}>
            {products.map(product => (
              <ProductCardV2
                key={product.id}
                id={product.id}
                title={product.title}
                description={product.description}
                price={product.price}
              />
            ))}
          </div>

          {/* Paginación */}
          <div className="catalog-v2-pagination">
            <button className="catalog-v2-pagination-btn">
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button className="catalog-v2-pagination-btn active">1</button>
            <button className="catalog-v2-pagination-btn">2</button>
            <button className="catalog-v2-pagination-btn">3</button>
            <span className="catalog-v2-pagination-dots">...</span>
            <button className="catalog-v2-pagination-btn">8</button>
            <button className="catalog-v2-pagination-btn">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};