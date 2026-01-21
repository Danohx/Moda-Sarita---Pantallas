import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Package, ShoppingBag, CreditCard } from 'lucide-react';

interface AccountLayoutProps {
  children: React.ReactNode;
  activeTab: string;
}

// Datos simulados basados en el documento
const mockOrders = [
  { 
    id: '#ORD-2025-001', 
    date: '15 Oct 2025', 
    total: 850.00, 
    status: 'Entregado', // Estado según el proceso 2.14 [cite: 847]
    items: 'Blusa Elegante de Seda, Jeans Slim'
  },
  { 
    id: '#ORD-2025-005', 
    date: '02 Nov 2025', 
    total: 450.00, 
    status: 'Enviado', // Estado según el proceso 2.14 [cite: 847]
    items: 'Vestido Floral de Verano'
  }
];

const mockApartados = [
  {
    id: '#APT-88',
    product: 'Chaqueta de Cuero Sintético',
    totalPrice: 1200.00,
    amountPaid: 400.00, // Lo "abonado" hasta el momento [cite: 821]
    deadline: '20 Nov 2025', // Fecha límite obligatoria [cite: 820]
    status: 'Activo'
  },
  {
    id: '#APT-92',
    product: 'Conjunto Ejecutivo',
    totalPrice: 1500.00,
    amountPaid: 1000.00,
    deadline: '05 Dic 2025',
    status: 'Activo'
  }
];

const mockCredit = {
  limit: 5000.00,   // Límite de crédito [cite: 868]
  debt: 1500.00,    // Saldo deudor [cite: 869]
  available: 3500.00, // Crédito disponible [cite: 870]
  history: [
    { date: '10 Oct 2025', concept: 'Compra #ORD-2025-001', amount: 850.00, type: 'charge' }, // Compra aumenta deuda [cite: 873]
    { date: '25 Oct 2025', concept: 'Abono en Efectivo', amount: -500.00, type: 'payment' }   // Abono reduce deuda [cite: 874]
  ]
};

// --- Layout Interno de Cuenta (Sidebar + Contenido) ---
const AccountLayout: React.FC<AccountLayoutProps> = ({ children, activeTab }) => {
  const navigate = useNavigate();
  
  return (
    <div className="account-container">
      <aside className="account-sidebar">
        <div className="account-profile">
          <div className="account-avatar">LN</div>
          <h3 className="account-name">Leonardo</h3>
          <p className="account-status">Cliente Frecuente</p>
        </div>
        <nav className="account-nav">
          {[
            { id: '', label: 'Mi Dashboard', icon: User },
            { id: 'orders', label: 'Mis Pedidos', icon: Package },
            { id: 'apartados', label: 'Mis Apartados', icon: ShoppingBag },
            { id: 'credits', label: 'Mi Crédito', icon: CreditCard },
          ].map(item => (
            <button 
              key={item.id}
              onClick={() => navigate(`/account/${item.id}`)}
              className={`account-nav-item ${activeTab === item.id ? 'account-nav-item-active' : ''}`}
            >
              <item.icon size={20} /> {item.label}
            </button>
          ))}
          <button onClick={() => navigate('/login')} className="account-logout">
            Cerrar Sesión
          </button>
        </nav>
      </aside>
      <main className="account-main">
        {children}
      </main>
    </div>
  );
};

// --- Sub-Páginas ---

export const AccountDashboard: React.FC = () => (
  <AccountLayout activeTab="">
    <h2 className="account-title">Bienvenido de nuevo</h2>
    <div className="dashboard-grid">
      <div className="dashboard-card dashboard-card-blue">
        <p className="dashboard-card-label">Pedidos en curso</p>
        <p className="dashboard-card-value">1</p>
      </div>
      <div className="dashboard-card dashboard-card-pink">
        <p className="dashboard-card-label">Apartados Activos</p>
        <p className="dashboard-card-value">2</p>
      </div>
      <div className="dashboard-card dashboard-card-green">
        <p className="dashboard-card-label">Crédito Disponible</p>
        <p className="dashboard-card-value">$2,500</p>
      </div>
    </div>
  </AccountLayout>
);

export const AccountOrders: React.FC = () => (
  <AccountLayout activeTab="orders">
    <h2 className="account-title">Mis Pedidos</h2>
    <div className="orders-list">
      {mockOrders.map((order) => (
        <div key={order.id} className="order-card">
          <div className="order-header">
            <span className="order-id">{order.id}</span>
            <span className={`order-status status-${order.status.toLowerCase()}`}>
              {order.status}
            </span>
          </div>
          <p className="order-date">Fecha: {order.date}</p>
          <p className="order-items">{order.items}</p>
          <div className="order-footer">
            <span className="order-total">Total: ${order.total.toFixed(2)}</span>
            <button className="btn-outline-sm">Ver Detalle</button>
          </div>
        </div>
      ))}
    </div>
  </AccountLayout>
);

export const AccountApartados: React.FC = () => (
  <AccountLayout activeTab="apartados">
    <h2 className="account-title">Mis Apartados</h2>
    <div className="apartados-grid">
      {mockApartados.map((apt) => {
        const remaining = apt.totalPrice - apt.amountPaid;
        const progress = (apt.amountPaid / apt.totalPrice) * 100;

        return (
          <div key={apt.id} className="apartado-card">
            <div className="apartado-header">
              <h3>{apt.product}</h3>
              <span className="apartado-deadline">Vence: {apt.deadline}</span>
            </div>
            
            <div className="progress-container">
              <div className="progress-bar" style={{ width: `${progress}%` }}></div>
            </div>
            
            <div className="apartado-stats">
              <div>
                <span className="stat-label">Abonado</span>
                <span className="stat-value">${apt.amountPaid.toFixed(2)}</span>
              </div>
              <div>
                <span className="stat-label">Restante</span>
                <span className="stat-value-highlight">${remaining.toFixed(2)}</span>
              </div>
            </div>

            <div className="apartado-actions">
              <button className="btn-secondary">Abonar</button>
              <button className="btn-primary">Liquidar</button>
            </div>
          </div>
        );
      })}
    </div>
  </AccountLayout>
);

export const AccountCredits: React.FC = () => (
  <AccountLayout activeTab="credits">
    <h2 className="account-title">Mi Crédito</h2>
    
    {/* Resumen de Estado de Cuenta [cite: 867] */}
    <div className="credit-summary">
      <div className="credit-card-main">
        <p>Crédito Disponible</p>
        <h2>${mockCredit.available.toFixed(2)}</h2>
      </div>
      <div className="credit-stats-row">
        <div className="credit-stat">
          <span>Límite Total</span>
          <strong>${mockCredit.limit.toFixed(2)}</strong>
        </div>
        <div className="credit-stat">
          <span>Saldo Deudor</span>
          <strong className="text-red">${mockCredit.debt.toFixed(2)}</strong>
        </div>
      </div>
    </div>

    <h3 className="section-subtitle">Movimientos Recientes</h3>
    
    {/* Historial de Transacciones [cite: 871] */}
    <div className="transactions-table-container">
      <table className="transactions-table">
        <thead>
          <tr>
            <th>Fecha</th>
            <th>Concepto</th>
            <th>Monto</th>
          </tr>
        </thead>
        <tbody>
          {mockCredit.history.map((tx, idx) => (
            <tr key={idx}>
              <td>{tx.date}</td>
              <td>{tx.concept}</td>
              <td className={tx.type === 'payment' ? 'text-green' : 'text-red'}>
                {tx.type === 'payment' ? '-' : '+'}${Math.abs(tx.amount).toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </AccountLayout>
);