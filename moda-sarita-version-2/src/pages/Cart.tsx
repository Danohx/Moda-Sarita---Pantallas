import React from 'react';
import { Link } from 'react-router-dom';

export const CartV2: React.FC = () => {
  const cartItems = [
    { id: 1, name: 'Blusa Elegante de Seda', size: 'M', color: 'Rosa', price: 450.00, quantity: 1 },
    { id: 2, name: 'Vestido Floral de Verano', size: 'CH', color: 'Floral', price: 600.00, quantity: 1 },
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = 150.00;
  const total = subtotal + shipping;

  return (
    <div className="cart-v2">
      <h1 className="cart-v2-title">Tu Carrito de Compras</h1>
      
      <div className="cart-v2-content">
        <div className="cart-v2-items">
          {cartItems.map(item => (
            <div key={item.id} className="cart-v2-item">
              <div className="cart-v2-item-image">
                <img src="https://loremflickr.com/200/300/blusa,fashion/all" alt={item.name} />
              </div>
              
              <div className="cart-v2-item-details">
                <div className="cart-v2-item-header">
                  <h3 className="cart-v2-item-name">{item.name}</h3>
                  <button className="cart-v2-item-remove">
                    <span className="material-symbols-outlined">close</span>
                  </button>
                </div>
                
                <p className="cart-v2-item-info">
                  Talla: {item.size} | Color: {item.color}
                </p>
                
                <div className="cart-v2-item-controls">
                  <div className="cart-v2-item-quantity">
                    <button className="cart-v2-item-quantity-btn">
                      <span className="material-symbols-outlined">remove</span>
                    </button>
                    <span className="cart-v2-item-quantity-value">{item.quantity}</span>
                    <button className="cart-v2-item-quantity-btn">
                      <span className="material-symbols-outlined">add</span>
                    </button>
                  </div>
                  
                  <p className="cart-v2-item-price">${item.price.toFixed(2)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-v2-summary">
          <h3 className="cart-v2-summary-title">Resumen del Pedido</h3>
          
          <div className="cart-v2-summary-details">
            <div className="cart-v2-summary-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            
            <div className="cart-v2-summary-row">
              <span>Envío</span>
              <span>${shipping.toFixed(2)}</span>
            </div>
            
            <div className="cart-v2-summary-row cart-v2-summary-total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
          
          <Link to="/checkout" className="cart-v2-checkout-btn">
            Proceder al Pago
            <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
          
          <Link to="/catalog" className="cart-v2-continue-btn">
            <span className="material-symbols-outlined">shopping_bag</span>
            Seguir Comprando
          </Link>
        </div>
      </div>
    </div>
  );
};