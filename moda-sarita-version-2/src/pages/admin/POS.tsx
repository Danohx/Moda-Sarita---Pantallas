import { useState } from 'react';
import { Search, Trash2, UserPlus } from 'lucide-react';
import { Modal } from '../../components/ui/Modal'; // Asegúrate de importar el componente Modal

export const POS = () => {
  const [openCorte, setOpenCorte] = useState(false);

  return (
    <div className="cart-container" style={{ padding: 0, minHeight: 'auto', maxWidth: '100%' }}>
      <div className="cart-grid">
        
        {/* IZQUIERDA: Catálogo POS */}
        <div className="pos-catalog" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="search-container" style={{ width: '100%' }}>
            <div className="search-icon" style={{ top: '50%', transform: 'translateY(-50%)' }}><Search size={20} /></div>
            <input type="text" className="search-input" placeholder="Buscar producto por nombre o código..." />
          </div>

          <div className="products-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))' }}>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="product-card" style={{ padding: '0.5rem', cursor: 'pointer' }}>
                <div className="product-image" style={{ height: '100px' }}>
                  <img src="https://loremflickr.com/600/800/silk,blouse/all" alt="Detail" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}/>
                </div>
                <div className="product-title" style={{ fontSize: '0.9rem' }}>Producto {i}</div>
                <div className="product-price">$250.00</div>
              </div>
            ))}
          </div>
        </div>

        {/* DERECHA: Carrito / Ticket */}
        <div className="cart-summary" style={{ height: 'calc(100vh - 140px)', display: 'flex', flexDirection: 'column' }}>
          <div className="summary-title" style={{ display: 'flex', justifyContent: 'space-between' }}>
            Ticket
            <button className="btn-outline-sm" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <UserPlus size={16}/> Cliente
            </button>
          </div>

          <div className="cart-items" style={{ flex: 1, overflowY: 'auto', marginBottom: '1rem' }}>
            <div className="cart-item" style={{ padding: '0.5rem' }}>
              <div className="cart-item-details">
                <div className="cart-item-header">
                  <span style={{ fontWeight: 'bold' }}>Vestido Verano</span>
                  <button className="cart-item-remove"><Trash2 size={16}/></button>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem' }}>
                  <span>1 x $250.00</span>
                  <span className="text-primary-vibrant">$250.00</span>
                </div>
              </div>
            </div>
          </div>

          <div className="summary-details">
            <div className="summary-row"><span>Subtotal</span><span>$250.00</span></div>
            <div className="summary-row"><span>Impuestos</span><span>$40.00</span></div>
            <div className="summary-total">
              <span>Total</span>
              <span style={{ fontSize: '1.5rem', color: 'var(--color-primary-vibrant)' }}>$290.00</span>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
            <button className="button button-outline" onClick={() => setOpenCorte(true)}>Corte de Caja</button>
            <button className="button button-primary">Cobrar</button>
          </div>
        </div>
      </div>

      {/* --- MODAL: CORTE DE CAJA --- */}
      <Modal isOpen={openCorte} onClose={() => setOpenCorte(false)} title="Corte de Caja">
          <div className="dashboard-grid" style={{ gridTemplateColumns: '1fr 1fr', marginBottom: '1.5rem' }}>
            <div className="dashboard-card dashboard-card-blue">
              <div className="dashboard-card-label">FONDO INICIAL</div>
              <div className="dashboard-card-value" style={{ fontSize: '1.2rem' }}>$1,000.00</div>
            </div>
            <div className="dashboard-card dashboard-card-green">
              <div className="dashboard-card-label">VENTAS SISTEMA</div>
              <div className="dashboard-card-value" style={{ fontSize: '1.2rem' }}>$2,450.00</div>
            </div>
          </div>

          <form className="form-grid">
            <div className="input-container full-width">
              <label className="input-label">Efectivo en Caja (Contado)</label>
              <input type="number" className="input-field" placeholder="0.00" style={{ fontSize: '1.5rem', fontWeight: 'bold' }} />
            </div>
            <div className="input-container">
              <label className="input-label">Vouchers (Tarjeta)</label>
              <input type="number" className="input-field" placeholder="0.00" />
            </div>
            <div className="input-container">
              <label className="input-label">Gastos/Retiros</label>
              <input type="number" className="input-field" placeholder="0.00" />
            </div>
            <div className="input-container full-width">
               <label className="input-label">Observaciones</label>
               <textarea className="input-field" rows={3}></textarea>
            </div>
          </form>

          <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
             <button className="button button-ghost button-full-width" onClick={() => setOpenCorte(false)}>Cancelar</button>
             <button className="button button-primary button-full-width">Cerrar Turno</button>
          </div>
      </Modal>
    </div>
  );
};