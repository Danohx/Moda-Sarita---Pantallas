import { useState } from 'react';
import { UserPlus, Megaphone, BarChart3, Users, Settings } from 'lucide-react';
import { Modal } from '../../components/ui/Modal';

export const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState<'marketing' | 'reports' | 'users' | 'settings'>('marketing');
  const [openUserModal, setOpenUserModal] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'marketing':
        return (
          <div className="checkout-section">
            <h2 className="checkout-section-title"><Megaphone className="section-icon" style={{marginRight:'0.5rem'}}/> Campañas y Cupones</h2>
            <div className="form-grid">
               <div className="input-container">
                  <label className="input-label">Código del Cupón</label>
                  <input className="input-field" placeholder="EJ. VERANO2025" />
               </div>
               <div className="input-container">
                  <label className="input-label">% Descuento</label>
                  <input type="number" className="input-field" placeholder="15" />
               </div>
               <div className="full-width"><button className="button button-primary">Crear Cupón</button></div>
            </div>
          </div>
        );
      case 'reports':
        return (
          <div className="checkout-section">
             <h2 className="checkout-section-title"><BarChart3 className="section-icon" style={{marginRight:'0.5rem'}}/> Reportes de Ventas</h2>
             <div style={{ height: '300px', background: '#f9fafb', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-gray)', border: '1px dashed var(--color-border)', borderRadius: '8px' }}>
                [Gráfica de Ventas Mensuales Aquí]
             </div>
             <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
                <button className="button button-outline">Exportar CSV</button>
                <button className="button button-outline">Exportar PDF</button>
             </div>
          </div>
        );
      case 'users':
        return (
          <div>
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h2 className="checkout-section-title"><Users className="section-icon" style={{marginRight:'0.5rem'}}/> Empleados y Roles</h2>
                <button className="button button-primary" onClick={() => setOpenUserModal(true)}>
                   <UserPlus size={18} style={{marginRight:'0.5rem'}}/> Nuevo Empleado
                </button>
             </div>
             <table className="transactions-table" style={{ background: 'white' }}>
               <thead><tr><th>Nombre</th><th>Rol</th><th>Email</th><th>Estado</th></tr></thead>
               <tbody>
                 <tr>
                   <td>Ana López</td>
                   <td><span className="status-enviado" style={{fontSize:'0.7rem'}}>Admin</span></td>
                   <td>ana@tienda.com</td>
                   <td className="text-green">Activo</td>
                 </tr>
               </tbody>
             </table>
          </div>
        );
      case 'settings':
        return (
           <div className="checkout-section">
              <h2 className="checkout-section-title"><Settings className="section-icon" style={{marginRight:'0.5rem'}}/> Configuración General</h2>
              <div className="form-grid">
                 <div className="input-container full-width">
                    <label className="input-label">Nombre de la Tienda</label>
                    <input className="input-field" defaultValue="Mi Boutique" />
                 </div>
                 <div className="full-width"><button className="button button-primary">Guardar Cambios</button></div>
              </div>
           </div>
        );
    }
  };

  return (
    <div>
      <h1 className="account-title">Administración Avanzada</h1>
      
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', overflowX: 'auto' }}>
         {[
           { id: 'marketing', label: 'Marketing' },
           { id: 'reports', label: 'Reportes' },
           { id: 'users', label: 'Usuarios' },
           { id: 'settings', label: 'Configuración' }
         ].map(tab => (
           <button 
             key={tab.id}
             onClick={() => setActiveTab(tab.id as any)}
             className={activeTab === tab.id ? 'button button-primary' : 'button button-ghost'}
             style={{ whiteSpace: 'nowrap' }}
           >
             {tab.label}
           </button>
         ))}
      </div>

      {renderContent()}

      {/* --- MODAL ALTA USUARIO --- */}
      <Modal isOpen={openUserModal} onClose={() => setOpenUserModal(false)} title="Registrar Colaborador">
            <form className="form-grid">
               <div className="input-container full-width">
                  <label className="input-label">Nombre Completo</label>
                  <input className="input-field" />
               </div>
               <div className="input-container">
                  <label className="input-label">Email</label>
                  <input type="email" className="input-field" />
               </div>
               <div className="input-container">
                  <label className="input-label">Rol</label>
                  <select className="input-field">
                     <option>Vendedor</option>
                     <option>Administrador</option>
                  </select>
               </div>
               <div className="full-width" style={{ marginTop: '1rem' }}>
                  <button className="button button-primary button-full-width">Crear Usuario</button>
               </div>
            </form>
      </Modal>
    </div>
  );
};