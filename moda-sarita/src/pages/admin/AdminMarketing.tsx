import { Megaphone, Tag } from 'lucide-react';

export const AdminMarketing = () => {
  return (
    <div>
      <h1 className="account-title">Marketing y Promociones</h1>

      <div className="checkout-section">
        <h2 className="checkout-section-title">
          <Megaphone className="section-icon" style={{ marginRight: '0.5rem' }} /> 
          Crear Nuevo Cupón
        </h2>
        
        <div className="form-grid">
          <div className="input-container">
            <label className="input-label">Código del Cupón</label>
            <input className="input-field" placeholder="EJ. VERANO2025" />
          </div>
          <div className="input-container">
            <label className="input-label">% Descuento</label>
            <input type="number" className="input-field" placeholder="15" />
          </div>
          <div className="input-container full-width">
             <label className="input-label">Descripción / Restricciones</label>
             <input className="input-field" placeholder="Válido solo en ropa de verano..." />
          </div>
          <div className="full-width">
            <button className="button button-primary">Crear Campaña</button>
          </div>
        </div>
      </div>
      
      {/* Lista de cupones activos */}
      <div className="checkout-section">
         <h3 className="checkout-section-title"><Tag size={18} style={{marginRight: '5px'}}/> Cupones Activos</h3>
         <div className="orders-list">
             <div className="order-card" style={{ padding: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                   <span>BIENVENIDA10</span>
                   <span className="text-green">Activo</span>
                </div>
                <div style={{ fontSize: '0.9rem', color: 'var(--color-gray)' }}>10% de descuento en primera compra</div>
             </div>
         </div>
      </div>
    </div>
  );
};