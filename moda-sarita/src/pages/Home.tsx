import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';

export const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <section className="hero-section">
        <div className="hero-overlay">
          <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop" alt="Hero" />
        </div>
        <div className="hero-content">
          <span className="hero-badge">Nueva Colección 2025</span>
          <h1 className="hero-title">Estilo que habla <br/><span className="hero-accent">por ti.</span></h1>
          <p className="hero-description">Descubre las tendencias más frescas de la temporada con descuentos exclusivos.</p>
          <div className="hero-actions">
            <Button onClick={() => navigate('/catalog')}>Ver Catálogo</Button>
          </div>
        </div>
      </section>

      <section className="categories-section">
        <h2 className="categories-title">Categorías Populares</h2>
        <div className="categories-grid">
          {['Blusas', 'Vestidos', 'Jeans', 'Accesorios'].map((cat) => (
            <div key={cat} onClick={() => navigate('/catalog')} className="category-card">
              <img src={`https://loremflickr.com/400/600/${cat},fashion/all`} alt={cat} />
              <div className="category-overlay">
                <h3 className="category-name">{cat}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};