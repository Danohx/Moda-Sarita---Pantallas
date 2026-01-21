import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

export const NavbarV2: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const navItems = [
    { path: '/', label: 'Inicio', icon: 'home' },
    { path: '/catalog', label: 'Catálogo', icon: 'storefront' },
    { path: '/contact', label: 'Contacto', icon: 'mail' },
  ];

  return (
    <nav className="navbar-v2">
      <div className="navbar-v2-container">
        {/* Logo */}
        <Link to="/" className="navbar-v2-logo">
          <div className="navbar-v2-logo-icon">
            <span className="material-symbols-outlined">diamond</span>
          </div>
          <div className="navbar-v2-logo-text">
            <span className="navbar-v2-logo-primary">MODA</span>
            <span className="navbar-v2-logo-accent">SARITA</span>
          </div>
        </Link>

        {/* Menú Principal */}
        <div className={`navbar-v2-menu ${isMenuOpen ? 'open' : ''}`}>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `navbar-v2-link ${isActive ? 'active' : ''}`
              }
              onClick={() => setIsMenuOpen(false)}
            >
              <span className="navbar-v2-link-icon">
                <span className="material-symbols-outlined">{item.icon}</span>
              </span>
              <span className="navbar-v2-link-text">{item.label}</span>
            </NavLink>
          ))}
        </div>

        {/* Acciones */}
        <div className="navbar-v2-actions">
          {/* Buscador */}
          <div className={`navbar-v2-search ${searchOpen ? 'open' : ''}`}>
            <button 
              className="navbar-v2-search-toggle"
              onClick={() => setSearchOpen(!searchOpen)}
            >
              <span className="material-symbols-outlined">search</span>
            </button>
            <div className="navbar-v2-search-input-container">
              <input 
                type="text" 
                placeholder="Buscar productos..." 
                className="navbar-v2-search-input"
              />
              <button className="navbar-v2-search-close" onClick={() => setSearchOpen(false)}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
          </div>

          {/* Acciones de Usuario */}
          <div className="navbar-v2-user-actions">
            <button className="navbar-v2-action-btn" title="Favoritos">
              <span className="material-symbols-outlined">favorite</span>
              <span className="navbar-v2-action-badge">3</span>
            </button>
            
            <Link to="/cart" className="navbar-v2-action-btn" title="Carrito">
              <span className="material-symbols-outlined">shopping_bag</span>
              <span className="navbar-v2-action-badge">2</span>
            </Link>
            
            <Link to="/account" className="navbar-v2-action-btn" title="Perfil">
              <span className="material-symbols-outlined">person</span>
            </Link>
            
            <button className="navbar-v2-theme-toggle" title="Cambiar tema">
              <span className="material-symbols-outlined">dark_mode</span>
            </button>
            </div>

            {/* Menú Móvil */}
            <button 
            className="navbar-v2-menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
            <span className="material-symbols-outlined">
              {isMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Menú Móvil Expandido */}
      {isMenuOpen && (
        <div className="navbar-v2-mobile-menu">
          <div className="navbar-v2-mobile-menu-content">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `navbar-v2-mobile-link ${isActive ? 'active' : ''}`
                }
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="material-symbols-outlined">{item.icon}</span>
                {item.label}
              </NavLink>
            ))}
            <div className="navbar-v2-mobile-actions">
              <button className="navbar-v2-mobile-action">
                <span className="material-symbols-outlined">favorite</span>
                Favoritos
              </button>
              <Link to="/cart" className="navbar-v2-mobile-action">
                <span className="material-symbols-outlined">shopping_bag</span>
                Carrito
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};