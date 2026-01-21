import React from 'react';
import { Link } from 'react-router-dom';

export const CheckoutV2: React.FC = () => {
  return (
    <div className="checkout-v2">
      <h1 className="checkout-v2-title">Finalizar Compra</h1>
      
      <div className="checkout-v2-content">
        <div className="checkout-v2-steps">
          <div className="checkout-v2-step checkout-v2-step-active">
            <span className="checkout-v2-step-number">1</span>
            <span className="checkout-v2-step-text">Envío</span>
          </div>
          <div className="checkout-v2-step">
            <span className="checkout-v2-step-number">2</span>
            <span className="checkout-v2-step-text">Pago</span>
          </div>
          <div className="checkout-v2-step">
            <span className="checkout-v2-step-number">3</span>
            <span className="checkout-v2-step-text">Confirmación</span>
          </div>
        </div>

        <div className="checkout-v2-sections">
          {/* Shipping Section */}
          <div className="checkout-v2-section">
            <div className="checkout-v2-section-header">
              <span className="material-symbols-outlined checkout-v2-section-icon">location_on</span>
              <h3 className="checkout-v2-section-title">Dirección de Envío</h3>
            </div>
            
            <div className="checkout-v2-address-grid">
              <div className="checkout-v2-input-group">
                <label className="checkout-v2-label">Calle y Número</label>
                <input type="text" placeholder="Av. Principal 123" className="checkout-v2-input" />
              </div>
              
              <div className="checkout-v2-input-group">
                <label className="checkout-v2-label">Colonia</label>
                <input type="text" placeholder="Centro" className="checkout-v2-input" />
              </div>
              
              <div className="checkout-v2-input-group">
                <label className="checkout-v2-label">Ciudad</label>
                <input type="text" placeholder="Huejutla" className="checkout-v2-input" />
              </div>
              
              <div className="checkout-v2-input-group">
                <label className="checkout-v2-label">Código Postal</label>
                <input type="text" placeholder="43000" className="checkout-v2-input" />
              </div>
            </div>
          </div>

          {/* Payment Section */}
          <div className="checkout-v2-section">
            <div className="checkout-v2-section-header">
              <span className="material-symbols-outlined checkout-v2-section-icon">credit_card</span>
              <h3 className="checkout-v2-section-title">Método de Pago</h3>
            </div>
            
            <div className="checkout-v2-payment-options">
              <button className="checkout-v2-payment-option checkout-v2-payment-option-active">
                <span className="material-symbols-outlined">payments</span>
                Pago Completo
              </button>
              
              <button className="checkout-v2-payment-option">
                <span className="material-symbols-outlined">event_available</span>
                Apartar (20%)
              </button>
            </div>
            
            <div className="checkout-v2-payment-form">
              <div className="checkout-v2-input-group">
                <label className="checkout-v2-label">Número de Tarjeta</label>
                <input type="text" placeholder="1234 5678 9012 3456" className="checkout-v2-input" />
              </div>
              
              <div className="checkout-v2-payment-grid">
                <div className="checkout-v2-input-group">
                  <label className="checkout-v2-label">Fecha de Expiración</label>
                  <input type="text" placeholder="MM/AA" className="checkout-v2-input" />
                </div>
                
                <div className="checkout-v2-input-group">
                  <label className="checkout-v2-label">CVV</label>
                  <input type="text" placeholder="123" className="checkout-v2-input" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="checkout-v2-summary">
          <h3 className="checkout-v2-summary-title">Resumen del Pedido</h3>
          
          <div className="checkout-v2-summary-details">
            <div className="checkout-v2-summary-row">
              <span>Subtotal</span>
              <span>$900.00</span>
            </div>
            
            <div className="checkout-v2-summary-row">
              <span>Envío</span>
              <span>$150.00</span>
            </div>
            
            <div className="checkout-v2-summary-row checkout-v2-summary-total">
              <span>Total</span>
              <span>$1,050.00</span>
            </div>
          </div>
          
          <button className="checkout-v2-confirm-btn">
            Confirmar Pedido
            <span className="material-symbols-outlined">check_circle</span>
          </button>
          
          <Link to="/cart" className="checkout-v2-back-btn">
            <span className="material-symbols-outlined">arrow_back</span>
            Volver al Carrito
          </Link>
        </div>
      </div>
    </div>
  );
};