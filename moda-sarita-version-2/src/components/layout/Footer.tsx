import React from 'react';
import { Link } from 'react-router-dom';

export const FooterV2: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-v2">
      {/* Sección Superior */}
      <div className="footer-v2-top">
        <div className="footer-v2-brand">
          <div className="footer-v2-logo">
            <span className="material-symbols-outlined">diamond</span>
            <div className="footer-v2-logo-text">
              <span>MODA</span>
              <span className="footer-v2-logo-accent">SARITA</span>
            </div>
          </div>
          <p className="footer-v2-tagline">
            Donde cada prenda cuenta una historia y cada estilo tiene voz propia.
          </p>
          <div className="footer-v2-social">
            <a href="#" className="footer-v2-social-link" aria-label="Instagram">
              <span className="material-symbols-outlined">photo_camera</span>
            </a>
            <a href="#" className="footer-v2-social-link" aria-label="Facebook">
              <span className="material-symbols-outlined">facebook</span>
            </a>
            <a href="#" className="footer-v2-social-link" aria-label="TikTok">
              <span className="material-symbols-outlined">video_library</span>
            </a>
            <a href="#" className="footer-v2-social-link" aria-label="WhatsApp">
              <span className="material-symbols-outlined">chat</span>
            </a>
          </div>
        </div>

        <div className="footer-v2-links-grid">
          <div className="footer-v2-links-section">
            <h3 className="footer-v2-links-title">Tienda</h3>
            <ul className="footer-v2-links-list">
              <li><Link to="/catalog">Nuevos Ingresos</Link></li>
              <li><Link to="/catalog?category=blusas">Blusas</Link></li>
              <li><Link to="/catalog?category=vestidos">Vestidos</Link></li>
              <li><Link to="/catalog?category=pantalones">Pantalones</Link></li>
              <li><Link to="/catalog?category=accesorios">Accesorios</Link></li>
            </ul>
          </div>

          <div className="footer-v2-links-section">
            <h3 className="footer-v2-links-title">Servicios</h3>
            <ul className="footer-v2-links-list">
              <li><Link to="/apartados">Sistema de Apartados</Link></li>
              <li><Link to="/credit">Crédito de Moda</Link></li>
              <li><Link to="/personal-shopper">Personal Shopper</Link></li>
              <li><Link to="/alterations">Alteraciones</Link></li>
              <li><Link to="/gift-cards">Tarjetas de Regalo</Link></li>
            </ul>
          </div>

          <div className="footer-v2-links-section">
            <h3 className="footer-v2-links-title">Ayuda</h3>
            <ul className="footer-v2-links-list">
              <li><Link to="/faq">Preguntas Frecuentes</Link></li>
              <li><Link to="/shipping">Envíos y Entregas</Link></li>
              <li><Link to="/returns">Devoluciones</Link></li>
              <li><Link to="/size-guide">Guía de Tallas</Link></li>
              <li><Link to="/contact">Contacto</Link></li>
            </ul>
          </div>

          <div className="footer-v2-links-section">
            <h3 className="footer-v2-links-title">Legal</h3>
            <ul className="footer-v2-links-list">
              <li><Link to="/privacy">Privacidad</Link></li>
              <li><Link to="/terms">Términos y Condiciones</Link></li>
              <li><Link to="/cookies">Política de Cookies</Link></li>
              <li><Link to="/returns-policy">Política de Devoluciones</Link></li>
              <li><Link to="/compliance">Aviso Legal</Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Sección de Contacto */}
      <div className="footer-v2-contact">
        <div className="footer-v2-contact-item">
          <span className="material-symbols-outlined footer-v2-contact-icon">location_on</span>
          <div className="footer-v2-contact-info">
            <h4 className="footer-v2-contact-title">Visítanos</h4>
            <p className="footer-v2-contact-text">Av. Revolución 123, Centro, Huejutla, Hgo.</p>
          </div>
        </div>
        <div className="footer-v2-contact-item">
          <span className="material-symbols-outlined footer-v2-contact-icon">call</span>
          <div className="footer-v2-contact-info">
            <h4 className="footer-v2-contact-title">Llámamos</h4>
            <p className="footer-v2-contact-text">+52 771 123 4567</p>
          </div>
        </div>
        <div className="footer-v2-contact-item">
          <span className="material-symbols-outlined footer-v2-contact-icon">mail</span>
          <div className="footer-v2-contact-info">
            <h4 className="footer-v2-contact-title">Escríbenos</h4>
            <p className="footer-v2-contact-text">hola@modasarita.com</p>
          </div>
        </div>
        <div className="footer-v2-contact-item">
          <span className="material-symbols-outlined footer-v2-contact-icon">schedule</span>
          <div className="footer-v2-contact-info">
            <h4 className="footer-v2-contact-title">Horario</h4>
            <p className="footer-v2-contact-text">Lun-Sáb: 10:00 - 20:00</p>
          </div>
        </div>
      </div>

      {/* Sección Inferior */}
      <div className="footer-v2-bottom">
        <div className="footer-v2-payment-methods">
          <span className="footer-v2-payment-title">Aceptamos:</span>
          <div className="footer-v2-payment-icons">
            <span className="material-symbols-outlined">credit_card</span>
            <span className="material-symbols-outlined">payments</span>
            <span className="material-symbols-outlined">qr_code</span>
            <span className="material-symbols-outlined">receipt</span>
          </div>
        </div>
        
        <div className="footer-v2-copyright">
          <p>© {currentYear} Moda Sarita Boutique. Todos los derechos reservados.</p>
          <p className="footer-v2-copyright-note">
            Diseñado con <span className="material-symbols-outlined">favorite</span> en Huejutla, Hidalgo.
          </p>
        </div>
      </div>
    </footer>
  );
};