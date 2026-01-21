import React from 'react';
import { ProductCardV2 } from './ProductCard';

// Datos de ejemplo - puedes reemplazar con tus imports reales
const MOCK_PRODUCTS = [
  {
    id: '1',
    title: 'Blusa Elegante de Seda',
    description: 'Perfecta para ocasiones especiales. Confección premium.',
    price: 450.00,
  },
  {
    id: '2',
    title: 'Vestido Floral de Verano',
    description: 'Fresco y cómodo para el día a día. Tela ligera.',
    price: 600.00,
  },
  {
    id: '3',
    title: 'Pantalones de Mezclilla',
    description: 'Un clásico que no puede faltar. Corte moderno.',
    price: 550.00,
  },
  {
    id: '4',
    title: 'Chaqueta de Cuero Sintético',
    description: 'Estilo rockero para tus outfits. Diseño exclusivo.',
    price: 800.00,
  },
  {
    id: '5',
    title: 'Conjunto Ejecutivo',
    description: 'Elegancia profesional. Ideal para oficina.',
    price: 1200.00,
  },
  {
    id: '6',
    title: 'Falda Midi Plisada',
    description: 'Movimiento y estilo. Tendencias 2025.',
    price: 480.00,
  },
  {
    id: '7',
    title: 'Sweater Oversized',
    description: 'Comodidad y moda. Lana premium.',
    price: 650.00,
  },
  {
    id: '8',
    title: 'Zapatos de Tacón',
    description: 'Altura con comodidad. Diseño italiano.',
    price: 890.00,
  },
];

export const HomeV2: React.FC = () => {
  return (
    <div className="home-v2">
      {/* Hero Banner con Efecto Parallax */}
      <section className="home-v2-hero">
        <div className="home-v2-hero-content">
          <div className="home-v2-hero-text">
            <span className="home-v2-hero-subtitle">COLECCIÓN PRIMAVERA 2025</span>
            <h1 className="home-v2-hero-title">
              Redefine Tu <span className="home-v2-hero-highlight">Estilo</span>
            </h1>
            <p className="home-v2-hero-description">
              Descubre piezas únicas que cuentan tu historia. Moda que sientes, estilo que expresas.
            </p>
            <div className="home-v2-hero-cta">
              <button className="home-v2-hero-btn home-v2-hero-btn-primary">
                <span>Explorar Colección</span>
                <span className="material-symbols-outlined">arrow_right_alt</span>
              </button>
              <button className="home-v2-hero-btn home-v2-hero-btn-outline">
                <span>Ver Ofertas</span>
                <span className="material-symbols-outlined">local_offer</span>
              </button>
            </div>
          </div>
          <div className="home-v2-hero-visual">
            <div className="home-v2-hero-image"></div>
          </div>
        </div>
      </section>

      {/* Colecciones Destacadas */}
      <section className="home-v2-collections">
        <div className="home-v2-collections-header">
          <h2 className="home-v2-section-title">Colecciones Destacadas</h2>
          <p className="home-v2-section-subtitle">Explora nuestras categorías más populares</p>
        </div>
        <div className="home-v2-collections-grid">
          {[
            { name: 'Elegancia Nocturna', items: '12 productos', color: '#F7D5E9' },
            { name: 'Estilo Casual', items: '24 productos', color: '#E9D5FF' },
            { name: 'Tendencias Urbana', items: '18 productos', color: '#D5E9F7' },
            { name: 'Boho Chic', items: '16 productos', color: '#E9F7D5' },
          ].map((collection, index) => (
            <div key={index} className="home-v2-collection-card">
              <div 
                className="home-v2-collection-bg" 
                style={{ backgroundColor: collection.color }}
              ></div>
              <div className="home-v2-collection-content">
                <h3 className="home-v2-collection-name">{collection.name}</h3>
                <p className="home-v2-collection-info">{collection.items}</p>
                <button className="home-v2-collection-btn">
                  <span>Explorar</span>
                  <span className="material-symbols-outlined">trending_flat</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Productos Destacados */}
      <section className="home-v2-featured">
        <div className="home-v2-featured-header">
          <div className="home-v2-featured-title-container">
            <h2 className="home-v2-section-title">Destacados de la Temporada</h2>
            <p className="home-v2-section-subtitle">Las piezas más buscadas por nuestros clientes</p>
          </div>
          <div className="home-v2-featured-filters">
            <button className="home-v2-filter-btn active">Todos</button>
            <button className="home-v2-filter-btn">Novedades</button>
            <button className="home-v2-filter-btn">Más Vendidos</button>
            <button className="home-v2-filter-btn">Ofertas</button>
          </div>
        </div>
        <div className="home-v2-products-grid">
          {MOCK_PRODUCTS.map((product) => (
            <ProductCardV2
              key={product.id}
              id={product.id}
              title={product.title}
              description={product.description}
              price={product.price}
            />
          ))}
        </div>
      </section>

      {/* Banner Promocional */}
      <section className="home-v2-promo">
        <div className="home-v2-promo-content">
          <div className="home-v2-promo-text">
            <span className="home-v2-promo-tag">OFERTA ESPECIAL</span>
            <h3 className="home-v2-promo-title">Hasta 40% OFF</h3>
            <p className="home-v2-promo-description">
              En toda la colección de verano. Tiempo limitado.
            </p>
            <button className="home-v2-promo-btn">
              <span>Aprovechar Oferta</span>
              <span className="material-symbols-outlined">bolt</span>
            </button>
          </div>
          <div className="home-v2-promo-timer">
            <div className="home-v2-promo-timer-item">
              <span className="home-v2-promo-timer-value">02</span>
              <span className="home-v2-promo-timer-label">Días</span>
            </div>
            <div className="home-v2-promo-timer-item">
              <span className="home-v2-promo-timer-value">14</span>
              <span className="home-v2-promo-timer-label">Horas</span>
            </div>
            <div className="home-v2-promo-timer-item">
              <span className="home-v2-promo-timer-value">45</span>
              <span className="home-v2-promo-timer-label">Min</span>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="home-v2-newsletter">
        <div className="home-v2-newsletter-content">
          <div className="home-v2-newsletter-icon">
            <span className="material-symbols-outlined">mail</span>
          </div>
          <div className="home-v2-newsletter-text">
            <h3 className="home-v2-newsletter-title">No te pierdas nada</h3>
            <p className="home-v2-newsletter-description">
              Suscríbete y recibe ofertas exclusivas y las últimas tendencias.
            </p>
          </div>
          <form className="home-v2-newsletter-form">
            <input 
              type="email" 
              placeholder="Tu correo electrónico" 
              className="home-v2-newsletter-input"
            />
            <button type="submit" className="home-v2-newsletter-btn">
              <span className="material-symbols-outlined">send</span>
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};