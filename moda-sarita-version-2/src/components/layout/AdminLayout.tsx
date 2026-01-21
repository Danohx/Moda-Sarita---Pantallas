import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Store, Package, Users, 
  Megaphone, BarChart3, Settings, LogOut, Truck 
} from 'lucide-react';

interface AdminLayoutProps {
  children: React.ReactNode;
  role: 'admin' | 'empleado';
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ children, role }) => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path ? 'account-nav-item-active' : '';

  // Estilo inline para el icono para alinearlo con el texto
  const iconStyle = { marginRight: '0.75rem' };

  return (
    <div className="account-container">
      <aside className="account-sidebar">
        <div className="account-profile">
          <div className="account-avatar">
            {role === 'admin' ? 'AD' : 'EM'}
          </div>
          <div className="account-name">
            {role === 'admin' ? 'Administrador' : 'Empleado'}
          </div>
          <div className="account-status">Panel de Control</div>
        </div>

        <nav className="account-nav">
          <Link to="/admin/dashboard" className={`account-nav-item ${isActive('/admin/dashboard')}`}>
            <LayoutDashboard size={20} style={iconStyle} /> Inicio
          </Link>
          
          <Link to="/admin/pos" className={`account-nav-item ${isActive('/admin/pos')}`}>
            <Store size={20} style={iconStyle} /> Punto de Venta
          </Link>

          <Link to="/admin/orders" className={`account-nav-item ${isActive('/admin/orders')}`}>
            <Truck size={20} style={iconStyle} /> Pedidos y Apartados
          </Link>

          <Link to="/admin/inventory" className={`account-nav-item ${isActive('/admin/inventory')}`}>
            <Package size={20} style={iconStyle} /> Inventario
          </Link>

          <Link to="/admin/customers" className={`account-nav-item ${isActive('/admin/customers')}`}>
            <Users size={20} style={iconStyle} /> Clientes
          </Link>

          {role === 'admin' && (
            <>
              <div className="filter-title" style={{ padding: '1rem 1rem 0.5rem', fontSize: '0.8rem', opacity: 0.7 }}>
                ADMINISTRACIÓN
              </div>
              
              {/* Enlaces individuales */}
              <Link to="/admin/marketing" className={`account-nav-item ${isActive('/admin/marketing')}`}>
                <Megaphone size={20} style={iconStyle} /> Marketing
              </Link>

              <Link to="/admin/reports" className={`account-nav-item ${isActive('/admin/reports')}`}>
                <BarChart3 size={20} style={iconStyle} /> Reportes
              </Link>

              {/* <Link to="/admin/users" className={`account-nav-item ${isActive('/admin/users')}`}>
                <Users size={20} style={iconStyle} /> Usuarios
              </Link> */}

              <Link to="/admin/settings" className={`account-nav-item ${isActive('/admin/settings')}`}>
                <Settings size={20} style={iconStyle} /> Configuración
              </Link>
            </>
          )}

          <button className="account-logout">
            <LogOut size={20} style={iconStyle} /> Cerrar Sesión
          </button>
        </nav>
      </aside>

      <main className="account-main" style={{ overflowY: 'auto', maxHeight: '90vh' }}>
        {children}
      </main>
    </div>
  );
};