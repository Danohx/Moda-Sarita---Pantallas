import { useState } from 'react';
import { Plus, Edit, Image as ImageIcon } from 'lucide-react';
import { Modal } from '../../components/ui/Modal';

export const Inventory = () => {
  const [openProductModal, setOpenProductModal] = useState(false);

  return (
    <div>
      <div className="catalog-header">
        <h1 className="account-title">Inventario de Productos</h1>
        <button className="button button-primary" onClick={() => setOpenProductModal(true)}>
          <Plus size={20} style={{ marginRight: '0.5rem' }} /> Nuevo Producto
        </button>
      </div>

      <div className="checkout-section">
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
           <input type="text" className="search-input" placeholder="Buscar por SKU o Nombre..." style={{ maxWidth: '300px' }} />
           <select className="input-field" style={{ width: 'auto' }}>
             <option>Todas las Categorías</option>
             <option>Ropa</option>
             <option>Accesorios</option>
           </select>
        </div>

        <div className="transactions-table-container">
          <table className="transactions-table">
            <thead>
              <tr>
                <th>Imagen</th>
                <th>Producto</th>
                <th>SKU</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <div style={{ width: '40px', height: '40px', background: '#eee', borderRadius: '4px' }}>
                    <img src="https://loremflickr.com/600/800/silk,blouse/all" alt="Detail" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}/>
                    </div>
                </td>
                <td style={{ fontWeight: 'bold' }}>Vestido Floral</td>
                <td>VS-001</td>
                <td>$450.00</td>
                <td className="text-green">12</td>
                <td>
                  <button className="btn-outline-sm" onClick={() => setOpenProductModal(true)} style={{display:'flex', alignItems:'center', gap:'5px'}}>
                    <Edit size={14} /> Editar
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* --- MODAL: ALTA/EDICIÓN --- */}
      <Modal isOpen={openProductModal} onClose={() => setOpenProductModal(false)} title="Detalle de Producto" maxWidth="800px">
            <div className="form-grid">
               {/* Columna Izquierda */}
               <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div className="input-container">
                    <label className="input-label">Nombre del Producto</label>
                    <input type="text" className="input-field" />
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="input-container">
                      <label className="input-label">SKU</label>
                      <input type="text" className="input-field" />
                    </div>
                    <div className="input-container">
                      <label className="input-label">Categoría</label>
                      <select className="input-field"><option>Seleccionar...</option></select>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                    <div className="input-container">
                      <label className="input-label">Compra</label>
                      <input type="number" className="input-field" />
                    </div>
                    <div className="input-container">
                      <label className="input-label">Venta</label>
                      <input type="number" className="input-field" />
                    </div>
                    <div className="input-container">
                      <label className="input-label">Stock</label>
                      <input type="number" className="input-field" />
                    </div>
                  </div>

                  <div className="input-container">
                    <label className="input-label">Descripción</label>
                    <textarea className="input-field" rows={4}></textarea>
                  </div>
               </div>

               {/* Columna Derecha */}
               <div>
                  <label className="input-label">Imágenes</label>
                  <div style={{ 
                    border: '2px dashed var(--color-accent)', borderRadius: '8px', height: '200px', 
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                    color: 'var(--color-gray)', marginBottom: '1rem', cursor: 'pointer'
                  }}>
                     <ImageIcon size={48} />
                     <span>Subir imagen</span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                     {[1,2,3].map(i => (
                       <div key={i} style={{ width: '60px', height: '60px', background: '#f3f4f6', borderRadius: '4px' }}></div>
                     ))}
                  </div>
               </div>
            </div>

            <div className="modal-actions" style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
              <button className="button button-ghost" onClick={() => setOpenProductModal(false)}>Cancelar</button>
              <button className="button button-primary">Guardar Producto</button>
            </div>
      </Modal>
    </div>
  );
};