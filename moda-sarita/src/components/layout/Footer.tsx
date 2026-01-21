import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4 className="footer-logo">Moda<span className="footer-logo-accent">Sarita</span></h4>
          <p className="footer-description">Tu destino de moda favorito. Ropa elegante y casual para resaltar tu estilo único.</p>
        </div>
        <div className="footer-section">
          <h5 className="footer-title">Tienda</h5>
          <ul className="footer-links">
            <li><Link to="/catalog">Novedades</Link></li>
            <li><Link to="/catalog">Ropa</Link></li>
            <li><Link to="/catalog">Accesorios</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h5 className="footer-title">Ayuda</h5>
          <ul className="footer-links">
            <li><Link to="/faq">Preguntas Frecuentes</Link></li>
            <li><Link to="/contact">Contacto</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h5 className="footer-title">Legal</h5>
          <ul className="footer-links">
            <li><Link to="/privacy">Políticas de Privacidad</Link></li>
            <li><Link to="/terms">Términos y Condiciones</Link></li>
          </ul>
        </div>
      </div>
      <div className="footer-copyright">
        © 2025 Moda Sarita. Todos los derechos reservados.
      </div>
    </footer>
  );
};