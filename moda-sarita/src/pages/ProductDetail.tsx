import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Star } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const ProductDetail: React.FC = () => {
  const navigate = useNavigate();
  
  return (
    <div className="product-detail-container">
      <button onClick={() => navigate('/catalog')} className="back-button">
        <ChevronRight className="back-icon"/> Volver al catálogo
      </button>
      <div className="product-detail-grid">
        <div className="product-image-large">
           <img src="https://loremflickr.com/600/800/silk,blouse/all" alt="Detail" />
        </div>
        <div className="product-info">
          <span className="product-badge">NUEVO INGRESO</span>
          <h1 className="product-title-large">Blusa Elegante de Seda</h1>
          <div className="product-rating">
            <div className="stars"><Star/><Star/><Star/><Star/><Star/></div>
            <span className="rating-count">(24 reseñas)</span>
          </div>
          <p className="product-price-large">$450.00</p>
          <p className="product-description">Una prenda esencial para tu guardarropa. Confeccionada con seda sintética de alta calidad, esta blusa ofrece un tacto suave y una caída elegante.</p>
          
          <div className="size-selector">
            <label className="size-label">Talla</label>
            <div className="size-options">
              {['CH', 'M', 'G', 'XG'].map(size => (
                <button key={size} className="size-option">{size}</button>
              ))}
            </div>
          </div>

          <div className="product-actions">
            <div className="quantity-selector-large">
              <button className="quantity-btn">-</button>
              <input className="quantity-input" value="1" readOnly />
              <button className="quantity-btn">+</button>
            </div>
            <Button fullWidth onClick={() => navigate('/cart')}>Añadir al Carrito</Button>
          </div>
        </div>
      </div>
    </div>
  );
};