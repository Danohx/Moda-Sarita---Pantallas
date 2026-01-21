import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, User, Search, Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path ? 'nav-link-active' : 'nav-link';

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Mobile Menu Button */}
        <div className="navbar-mobile-toggle">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="mobile-menu-button">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <span className="logo-text">Moda<span className="logo-accent">Sarita</span></span>
        </Link>

        {/* Desktop Navigation */}
        <div className="navbar-desktop">
          <Link to="/" className={isActive('/')}>Inicio</Link>
          <Link to="/catalog" className={isActive('/catalog')}>Catálogo</Link>
          <Link to="/contact" className={isActive('/contact')}>Contacto</Link>
        </div>

        {/* Icons */}
        <div className="navbar-icons">
          <Link to="/catalog"><Search className="nav-icon" /></Link>
          <Link to="/account"><User className="nav-icon" /></Link>
          <Link to="/cart" className="cart-icon-wrapper">
            <ShoppingBag className="nav-icon" />
            <span className="cart-badge">2</span>
          </Link>
        </div>
      </div>
      
      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="navbar-mobile-menu">
          <Link to="/" onClick={() => setIsMenuOpen(false)} className="mobile-menu-link">Inicio</Link>
          <Link to="/catalog" onClick={() => setIsMenuOpen(false)} className="mobile-menu-link">Catálogo</Link>
          <Link to="/account" onClick={() => setIsMenuOpen(false)} className="mobile-menu-link">Mi Cuenta</Link>
        </div>
      )}
    </nav>
  );
};