import { useState } from 'react';
import { Users, UserPlus } from 'lucide-react';
import { Modal } from '../../components/ui/Modal';

export const AdminUsers = () => {
  const [openUserModal, setOpenUserModal] = useState(false);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 className="account-title">Gestión de Usuarios</h1>
        <button className="button button-primary" onClick={() => setOpenUserModal(true)}>
           <UserPlus size={18} style={{ marginRight: '0.5rem' }} /> Nuevo Empleado
        </button>
      </div>

      <div className="checkout-section">
        <h2 className="checkout-section-title">
          <Users className="section-icon" style={{ marginRight: '0.5rem' }} /> 
          Directorio de Empleados
        </h2>
        
        <div className="transactions-table-container">
          <table className="transactions-table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Rol</th>
                <th>Email</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Ana López</td>
                <td><span className="status-enviado" style={{ fontSize: '0.7rem' }}>Admin</span></td>
                <td>ana@tienda.com</td>
                <td className="text-green">Activo</td>
                <td><button className="btn-outline-sm">Editar</button></td>
              </tr>
              <tr>
                <td>Carlos Ruiz</td>
                <td><span className="status-procesando" style={{ fontSize: '0.7rem' }}>Vendedor</span></td>
                <td>carlos@tienda.com</td>
                <td className="text-green">Activo</td>
                <td><button className="btn-outline-sm">Editar</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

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