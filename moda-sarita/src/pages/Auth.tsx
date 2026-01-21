import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

// --- PANTALLA LOGIN ---
export const Login: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Bienvenido</h2>
        <p className="auth-subtitle">Ingresa a tu cuenta para continuar</p>
        <Input placeholder="Correo electrónico" type="email" />
        <Input placeholder="Contraseña" type="password" />
        <div className="auth-forgot">
          <button className="auth-link">¿Olvidaste tu contraseña?</button>
        </div>
        <Button fullWidth onClick={() => navigate('/account')}>Iniciar Sesión</Button>
        <div className="auth-switch">
          ¿No tienes cuenta? <button onClick={() => navigate('/register')} className="auth-link">Regístrate</button>
        </div>
      </div>
    </div>
  );
};

// --- PANTALLA REGISTRO ---
export const Register: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="auth-container register-container">
      <div className="auth-card">
        <h2 className="auth-title">Crear Cuenta</h2>
        <p className="auth-subtitle">Únete a Moda Sarita</p>
        <Input label="Nombre Completo" placeholder="Maria Pérez" />
        <Input label="Teléfono" placeholder="771 123 4567" type="tel" />
        <Input label="Correo electrónico" placeholder="maria@ejemplo.com" type="email" />
        <Input label="Contraseña" type="password" />
        <Input label="Confirmar Contraseña" type="password" />
        <div className="auth-terms">
          <input type="checkbox" className="auth-checkbox" />
          <p>Acepto las <button className="auth-link">Políticas de Privacidad</button></p>
        </div>
        <Button fullWidth onClick={() => navigate('/account')}>Registrarse</Button>
      </div>
    </div>
  );
};