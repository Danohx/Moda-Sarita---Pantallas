import React from 'react';
import { Link } from 'react-router-dom';

export const LoginV2: React.FC = () => {
  return (
    <div className="auth-v2">
      <div className="auth-v2-card">
        <div className="auth-v2-header">
          <span className="material-symbols-outlined auth-v2-icon">diamond</span>
          <h2 className="auth-v2-title">Iniciar Sesión</h2>
          <p className="auth-v2-subtitle">Ingresa a tu cuenta para continuar</p>
        </div>

        <form className="auth-v2-form">
          <div className="auth-v2-input-group">
            <label htmlFor="email" className="auth-v2-label">Correo electrónico</label>
            <input 
              id="email"
              type="email" 
              placeholder="tu@email.com" 
              className="auth-v2-input"
            />
          </div>

          <div className="auth-v2-input-group">
            <label htmlFor="password" className="auth-v2-label">Contraseña</label>
            <input 
              id="password"
              type="password" 
              placeholder="••••••••" 
              className="auth-v2-input"
            />
          </div>

          <div className="auth-v2-options">
            <label className="auth-v2-remember">
              <input type="checkbox" />
              <span>Recordar mi cuenta</span>
            </label>
            <button type="button" className="auth-v2-forgot">
              ¿Olvidaste tu contraseña?
            </button>
          </div>

          <button type="submit" className="auth-v2-submit-btn">
            Iniciar Sesión
            <span className="material-symbols-outlined">login</span>
          </button>
        </form>

        <div className="auth-v2-footer">
          <p className="auth-v2-footer-text">
            ¿No tienes cuenta?{' '}
            <Link to="/register" className="auth-v2-footer-link">Regístrate aquí</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export const RegisterV2: React.FC = () => {
  return (
    <div className="auth-v2">
      <div className="auth-v2-card">
        <div className="auth-v2-header">
          <span className="material-symbols-outlined auth-v2-icon">person_add</span>
          <h2 className="auth-v2-title">Crear Cuenta</h2>
          <p className="auth-v2-subtitle">Únete a la familia Moda Sarita</p>
        </div>

        <form className="auth-v2-form">
          <div className="auth-v2-form-grid">
            <div className="auth-v2-input-group">
              <label htmlFor="name" className="auth-v2-label">Nombre completo</label>
              <input 
                id="name"
                type="text" 
                placeholder="Maria Pérez" 
                className="auth-v2-input"
              />
            </div>

            <div className="auth-v2-input-group">
              <label htmlFor="phone" className="auth-v2-label">Teléfono</label>
              <input 
                id="phone"
                type="tel" 
                placeholder="771 123 4567" 
                className="auth-v2-input"
              />
            </div>

            <div className="auth-v2-input-group">
              <label htmlFor="email" className="auth-v2-label">Correo electrónico</label>
              <input 
                id="email"
                type="email" 
                placeholder="maria@ejemplo.com" 
                className="auth-v2-input"
              />
            </div>

            <div className="auth-v2-input-group">
              <label htmlFor="password" className="auth-v2-label">Contraseña</label>
              <input 
                id="password"
                type="password" 
                placeholder="••••••••" 
                className="auth-v2-input"
              />
            </div>

            <div className="auth-v2-input-group">
              <label htmlFor="confirm-password" className="auth-v2-label">Confirmar Contraseña</label>
              <input 
                id="confirm-password"
                type="password" 
                placeholder="••••••••" 
                className="auth-v2-input"
              />
            </div>
          </div>

          <div className="auth-v2-terms">
            <label className="auth-v2-terms-label">
              <input type="checkbox" required />
              <span>
                Acepto los{' '}
                <button type="button" className="auth-v2-terms-link">Términos y Condiciones</button>{' '}
                y las{' '}
                <button type="button" className="auth-v2-terms-link">Políticas de Privacidad</button>
              </span>
            </label>
          </div>

          <button type="submit" className="auth-v2-submit-btn">
            Crear Cuenta
            <span className="material-symbols-outlined">person_add</span>
          </button>
        </form>

        <div className="auth-v2-footer">
          <p className="auth-v2-footer-text">
            ¿Ya tienes cuenta?{' '}
            <Link to="/login" className="auth-v2-footer-link">Inicia sesión aquí</Link>
          </p>
        </div>
      </div>
    </div>
  );
};