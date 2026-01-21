import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, CreditCard } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export const Checkout: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="checkout-container">
      <h1 className="checkout-title">Finalizar Compra</h1>
      
      <div className="checkout-section">
        <h2 className="checkout-section-title"><MapPin className="section-icon"/> 1. Dirección de Envío</h2>
        <div className="address-grid">
          <Input label="Calle y Número" placeholder="Av. Principal 123" />
          <Input label="Colonia" placeholder="Centro" />
          <Input label="Ciudad" placeholder="Huejutla" />
          <Input label="Código Postal" placeholder="43000" />
        </div>
      </div>

      <div className="checkout-section">
        <h2 className="checkout-section-title"><CreditCard className="section-icon"/> 2. Método de Pago</h2>
        <div className="payment-options">
          <button className="payment-option payment-option-active">Pago Completo</button>
          <button className="payment-option">Apartar (20%)</button>
        </div>
        <div className="payment-placeholder">
          Aquí se integrará el formulario de Tarjeta o botón de PayPal
        </div>
      </div>

      <Button fullWidth onClick={() => navigate('/account')}>Confirmar Pedido</Button>
    </div>
  );
};