import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Heart } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const Catalog: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="catalog-container">
      <div className="catalog-header">
        <h1 className="catalog-title">Catálogo</h1>
        <div className="search-container">
          <Search className="search-icon" />
          <input type="text" placeholder="Buscar productos..." className="search-input" />
        </div>
      </div>
      
      <div className="catalog-content">
        <aside className="filters-sidebar">
          <div className="filter-group">
            <h3 className="filter-title">Categorías</h3>
            <div className="filter-options">
              <label className="filter-option"><input type="checkbox" className="filter-checkbox"/> Blusas</label>
              <label className="filter-option"><input type="checkbox" className="filter-checkbox"/> Pantalones</label>
              <label className="filter-option"><input type="checkbox" className="filter-checkbox"/> Vestidos</label>
            </div>
          </div>
          <div className="filter-group">
            <h3 className="filter-title">Precio</h3>
            <input type="range" className="price-range" />
          </div>
        </aside>

        <div className="products-grid">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className="product-card">
              <div className="product-image">
                <img src={`https://loremflickr.com/400/500/clothing,fashion?random=${item}`} alt="Product" />
                <button className="product-wishlist"><Heart size={20} /></button>
              </div>
              <h3 className="product-title">Blusa Casual Seda</h3>
              <p className="product-price">$450.00</p>
              <Button fullWidth onClick={() => navigate('/product/1')}>Ver Detalle</Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};