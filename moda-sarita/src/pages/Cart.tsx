import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const Cart: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="cart-container">
      <h1 className="cart-title">Tu Carrito (2 artículos)</h1>
      <div className="cart-grid">
        <div className="cart-items">
          {[1, 2].map(item => (
            <div key={item} className="cart-item">
              <div className="cart-item-image">
                <img src={`https://loremflickr.com/600/800/silk,blouse/all`} alt="Cart Item" />
              </div>
              <div className="cart-item-details">
                <div className="cart-item-header">
                  <h3 className="cart-item-title">Blusa Seda</h3>
                  <button className="cart-item-remove"><X size={20}/></button>
                </div>
                <p className="cart-item-info">Talla: M | Color: Rosa</p>
                <div className="cart-item-footer">
                  <div className="quantity-selector">
                    <button className="quantity-btn">-</button>
                    <span className="quantity-value">1</span>
                    <button className="quantity-btn">+</button>
                  </div>
                  <p className="cart-item-price">$450.00</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="cart-summary">
          <h3 className="summary-title">Resumen</h3>
          <div className="summary-details">
            <div className="summary-row"><span>Subtotal</span><span>$900.00</span></div>
            <div className="summary-row"><span>Envío</span><span>$150.00</span></div>
            <div className="summary-total">
              <span>Total</span><span>$1,050.00</span>
            </div>
          </div>
          <Button fullWidth onClick={() => navigate('/checkout')}>Proceder al Pago</Button>
        </div>
      </div>
    </div>
  );
};