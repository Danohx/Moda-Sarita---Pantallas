import React from 'react';
import { useNavigate } from 'react-router-dom';

interface AccountLayoutV2Props {
  children: React.ReactNode;
  activeTab: string;
}

// Datos simulados
const mockOrders = [
  { 
    id: '#ORD-2025-001', 
    date: '15 Oct 2025', 
    total: 850.00, 
    status: 'Entregado',
    items: 'Blusa Elegante de Seda, Jeans Slim'
  },
  { 
    id: '#ORD-2025-005', 
    date: '02 Nov 2025', 
    total: 450.00, 
    status: 'Enviado',
    items: 'Vestido Floral de Verano'
  }
];

const mockApartados = [
  {
    id: '#APT-88',
    product: 'Chaqueta de Cuero Sintético',
    totalPrice: 1200.00,
    amountPaid: 400.00,
    deadline: '20 Nov 2025',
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
  limit: 5000.00,
  debt: 1500.00,
  available: 3500.00,
  history: [
    { date: '10 Oct 2025', concept: 'Compra #ORD-2025-001', amount: 850.00, type: 'charge' },
    { date: '25 Oct 2025', concept: 'Abono en Efectivo', amount: -500.00, type: 'payment' }
  ]
};

// --- Layout Interno de Cuenta V2 ---
const AccountLayoutV2: React.FC<AccountLayoutV2Props> = ({ children, activeTab }) => {
  const navigate = useNavigate();
  
  const menuItems = [
    { id: '', label: 'Dashboard', icon: 'dashboard' },
    { id: 'orders', label: 'Mis Pedidos', icon: 'local_shipping' },
    { id: 'apartados', label: 'Mis Apartados', icon: 'inventory' },
    { id: 'credits', label: 'Mi Crédito', icon: 'credit_card' },
    { id: 'wishlist', label: 'Favoritos', icon: 'favorite' },
    { id: 'settings', label: 'Configuración', icon: 'settings' },
  ];

  return (
    <div className="account-v2">
      {/* Header de Cuenta */}
      <div className="account-v2-header">
        <div className="account-v2-header-content">
          <div className="account-v2-profile">
            <div className="account-v2-avatar">
              <span className="account-v2-avatar-text">LN</span>
              <div className="account-v2-status-indicator"></div>
            </div>
            <div className="account-v2-profile-info">
              <h2 className="account-v2-name">Leonardo</h2>
              <p className="account-v2-status">Cliente Frecuente</p>
              <p className="account-v2-email">leonardo@email.com</p>
            </div>
          </div>
          <button className="account-v2-notification">
            <span className="material-symbols-outlined">notifications</span>
            <span className="account-v2-notification-badge">3</span>
          </button>
        </div>
      </div>

      <div className="account-v2-container">
        {/* Sidebar Navegación */}
        <aside className="account-v2-sidebar">
          <nav className="account-v2-nav">
            {menuItems.map(item => (
              <button
                key={item.id}
                onClick={() => navigate(`/account/${item.id}`)}
                className={`account-v2-nav-item ${activeTab === item.id ? 'active' : ''}`}
              >
                <span className="account-v2-nav-icon">
                  <span className="material-symbols-outlined">{item.icon}</span>
                </span>
                <span className="account-v2-nav-label">{item.label}</span>
                {activeTab === item.id && (
                  <span className="account-v2-nav-indicator"></span>
                )}
              </button>
            ))}
            
            <div className="account-v2-nav-divider"></div>
            
            <button 
              onClick={() => navigate('/login')} 
              className="account-v2-logout"
            >
              <span className="account-v2-nav-icon">
                <span className="material-symbols-outlined">logout</span>
              </span>
              <span className="account-v2-nav-label">Cerrar Sesión</span>
            </button>
          </nav>
          
          {/* Widget de Crédito */}
          <div className="account-v2-credit-widget">
            <div className="account-v2-credit-header">
              <span className="material-symbols-outlined">credit_card</span>
              <h4>Crédito Disponible</h4>
            </div>
            <div className="account-v2-credit-amount">
              <span className="account-v2-credit-value">$3,500.00</span>
              <span className="account-v2-credit-label">Límite: $5,000.00</span>
            </div>
            <div className="account-v2-credit-progress">
              <div className="account-v2-credit-progress-bar" style={{ width: '70%' }}></div>
            </div>
            <button className="account-v2-credit-btn">
              Abonar Crédito
            </button>
          </div>
        </aside>

        {/* Contenido Principal */}
        <main className="account-v2-main">
          <div className="account-v2-content">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

// --- Sub-Páginas V2 ---

export const AccountDashboardV2: React.FC = () => (
  <AccountLayoutV2 activeTab="">
    <div className="account-v2-dashboard">
      <div className="account-v2-dashboard-header">
        <h1 className="account-v2-dashboard-title">Bienvenido de nuevo, Leonardo</h1>
        <p className="account-v2-dashboard-subtitle">Resumen de tu actividad reciente</p>
      </div>

      {/* Stats Cards */}
      <div className="account-v2-stats-grid">
        <div className="account-v2-stat-card account-v2-stat-card-primary">
          <div className="account-v2-stat-icon">
            <span className="material-symbols-outlined">local_shipping</span>
          </div>
          <div className="account-v2-stat-info">
            <p className="account-v2-stat-label">Pedidos Activos</p>
            <h3 className="account-v2-stat-value">1</h3>
          </div>
          <button className="account-v2-stat-action">
            <span className="material-symbols-outlined">visibility</span>
          </button>
        </div>

        <div className="account-v2-stat-card account-v2-stat-card-accent">
          <div className="account-v2-stat-icon">
            <span className="material-symbols-outlined">inventory</span>
          </div>
          <div className="account-v2-stat-info">
            <p className="account-v2-stat-label">Apartados Activos</p>
            <h3 className="account-v2-stat-value">2</h3>
          </div>
          <button className="account-v2-stat-action">
            <span className="material-symbols-outlined">visibility</span>
          </button>
        </div>

        <div className="account-v2-stat-card account-v2-stat-card-success">
          <div className="account-v2-stat-icon">
            <span className="material-symbols-outlined">credit_card</span>
          </div>
          <div className="account-v2-stat-info">
            <p className="account-v2-stat-label">Crédito Disponible</p>
            <h3 className="account-v2-stat-value">$3,500</h3>
          </div>
          <button className="account-v2-stat-action">
            <span className="material-symbols-outlined">add</span>
          </button>
        </div>

        <div className="account-v2-stat-card account-v2-stat-card-warning">
          <div className="account-v2-stat-icon">
            <span className="material-symbols-outlined">favorite</span>
          </div>
          <div className="account-v2-stat-info">
            <p className="account-v2-stat-label">Favoritos</p>
            <h3 className="account-v2-stat-value">5</h3>
          </div>
          <button className="account-v2-stat-action">
            <span className="material-symbols-outlined">shopping_bag</span>
          </button>
        </div>
      </div>

      {/* Actividad Reciente */}
      <div className="account-v2-activity">
        <div className="account-v2-activity-header">
          <h2 className="account-v2-activity-title">Actividad Reciente</h2>
          <button className="account-v2-activity-filter">
            <span className="material-symbols-outlined">filter_list</span>
            Filtrar
          </button>
        </div>
        
        <div className="account-v2-activity-list">
          {[
            { icon: 'shopping_cart', text: 'Compra realizada #ORD-2025-005', date: 'Hoy, 14:30', amount: '-$450.00' },
            { icon: 'payments', text: 'Abono a crédito', date: 'Ayer, 11:15', amount: '+$500.00' },
            { icon: 'inventory', text: 'Apartado actualizado #APT-92', date: '25 Oct 2025', amount: '-$200.00' },
            { icon: 'local_shipping', text: 'Pedido entregado #ORD-2025-001', date: '15 Oct 2025', amount: '-$850.00' },
          ].map((activity, index) => (
            <div key={index} className="account-v2-activity-item">
              <div className="account-v2-activity-icon">
                <span className="material-symbols-outlined">{activity.icon}</span>
              </div>
              <div className="account-v2-activity-content">
                <p className="account-v2-activity-text">{activity.text}</p>
                <p className="account-v2-activity-date">{activity.date}</p>
              </div>
              <div className={`account-v2-activity-amount ${
                activity.amount.startsWith('+') ? 'positive' : 'negative'
              }`}>
                {activity.amount}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </AccountLayoutV2>
);

export const AccountOrdersV2: React.FC = () => (
  <AccountLayoutV2 activeTab="orders">
    <div className="account-v2-orders">
      <div className="account-v2-orders-header">
        <div className="account-v2-orders-title-container">
          <h1 className="account-v2-orders-title">Mis Pedidos</h1>
          <p className="account-v2-orders-subtitle">Historial y estado de tus compras</p>
        </div>
        <div className="account-v2-orders-filters">
          <button className="account-v2-filter-btn active">Todos</button>
          <button className="account-v2-filter-btn">Activos</button>
          <button className="account-v2-filter-btn">Entregados</button>
          <button className="account-v2-filter-btn">Cancelados</button>
        </div>
      </div>

      <div className="account-v2-orders-list">
        {mockOrders.map((order) => (
          <div key={order.id} className="account-v2-order-card">
            <div className="account-v2-order-header">
              <div className="account-v2-order-info">
                <h3 className="account-v2-order-id">{order.id}</h3>
                <p className="account-v2-order-date">{order.date}</p>
              </div>
              <div className={`account-v2-order-status status-${order.status.toLowerCase()}`}>
                <span className="account-v2-status-icon">
                  <span className="material-symbols-outlined">
                    {order.status === 'Entregado' ? 'check_circle' : 'local_shipping'}
                  </span>
                </span>
                <span className="account-v2-status-text">{order.status}</span>
              </div>
            </div>
            
            <div className="account-v2-order-items">
              <p className="account-v2-order-items-text">{order.items}</p>
            </div>
            
            <div className="account-v2-order-footer">
              <div className="account-v2-order-total">
                <span className="account-v2-order-total-label">Total:</span>
                <span className="account-v2-order-total-value">${order.total.toFixed(2)}</span>
              </div>
              <div className="account-v2-order-actions">
                <button className="account-v2-order-btn account-v2-order-btn-secondary">
                  <span className="material-symbols-outlined">visibility</span>
                  Ver Detalle
                </button>
                <button className="account-v2-order-btn account-v2-order-btn-primary">
                  <span className="material-symbols-outlined">repeat</span>
                  Comprar Nuevamente
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </AccountLayoutV2>
);

export const AccountApartadosV2: React.FC = () => (
  <AccountLayoutV2 activeTab="apartados">
    <div className="account-v2-apartados">
      <div className="account-v2-apartados-header">
        <div className="account-v2-apartados-title-container">
          <h1 className="account-v2-apartados-title">Mis Apartados</h1>
          <p className="account-v2-apartados-subtitle">Productos apartados y su estado</p>
        </div>
        <button className="account-v2-apartados-add">
          <span className="material-symbols-outlined">add</span>
          Nuevo Apartado
        </button>
      </div>

      <div className="account-v2-apartados-grid">
        {mockApartados.map((apt) => {
          const remaining = apt.totalPrice - apt.amountPaid;
          const progress = (apt.amountPaid / apt.totalPrice) * 100;
          const daysRemaining = Math.ceil((new Date(apt.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24));

          return (
            <div key={apt.id} className="account-v2-apartado-card">
              <div className="account-v2-apartado-header">
                <div className="account-v2-apartado-badge">
                  <span className="material-symbols-outlined">inventory</span>
                  <span>{apt.id}</span>
                </div>
                <div className={`account-v2-apartado-status ${daysRemaining < 7 ? 'warning' : ''}`}>
                  <span className="material-symbols-outlined">schedule</span>
                  <span>{daysRemaining} días restantes</span>
                </div>
              </div>
              
              <div className="account-v2-apartado-content">
                <h3 className="account-v2-apartado-product">{apt.product}</h3>
                <p className="account-v2-apartado-deadline">Vence: {apt.deadline}</p>
                
                <div className="account-v2-apartado-progress">
                  <div className="account-v2-apartado-progress-info">
                    <span className="account-v2-apartado-progress-label">
                      {Math.round(progress)}% Completado
                    </span>
                    <span className="account-v2-apartado-progress-value">
                      ${apt.amountPaid.toFixed(2)} / ${apt.totalPrice.toFixed(2)}
                    </span>
                  </div>
                  <div className="account-v2-apartado-progress-bar">
                    <div 
                      className="account-v2-apartado-progress-fill" 
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                </div>
                
                <div className="account-v2-apartado-stats">
                  <div className="account-v2-apartado-stat">
                    <span className="account-v2-apartado-stat-label">Abonado</span>
                    <span className="account-v2-apartado-stat-value">${apt.amountPaid.toFixed(2)}</span>
                  </div>
                  <div className="account-v2-apartado-stat">
                    <span className="account-v2-apartado-stat-label">Restante</span>
                    <span className="account-v2-apartado-stat-value highlight">${remaining.toFixed(2)}</span>
                  </div>
                </div>
              </div>
              
              <div className="account-v2-apartado-actions">
                <button className="account-v2-apartado-btn account-v2-apartado-btn-secondary">
                  <span className="material-symbols-outlined">payments</span>
                  Abonar
                </button>
                <button className="account-v2-apartado-btn account-v2-apartado-btn-primary">
                  <span className="material-symbols-outlined">check_circle</span>
                  Liquidar
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </AccountLayoutV2>
);

export const AccountCreditsV2: React.FC = () => (
  <AccountLayoutV2 activeTab="credits">
    <div className="account-v2-credits">
      <div className="account-v2-credits-header">
        <h1 className="account-v2-credits-title">Mi Crédito</h1>
        <p className="account-v2-credits-subtitle">Gestiona tu línea de crédito de moda</p>
      </div>

      {/* Resumen de Crédito */}
      <div className="account-v2-credit-summary">
        <div className="account-v2-credit-summary-card">
          <div className="account-v2-credit-summary-icon">
            <span className="material-symbols-outlined">credit_score</span>
          </div>
          <div className="account-v2-credit-summary-content">
            <h2 className="account-v2-credit-summary-title">Crédito Disponible</h2>
            <p className="account-v2-credit-summary-amount">${mockCredit.available.toFixed(2)}</p>
            <p className="account-v2-credit-summary-info">
              Límite total: ${mockCredit.limit.toFixed(2)} • Utilizado: ${mockCredit.debt.toFixed(2)}
            </p>
          </div>
        </div>
        
        <div className="account-v2-credit-stats">
          <div className="account-v2-credit-stat">
            <div className="account-v2-credit-stat-icon">
              <span className="material-symbols-outlined">trending_up</span>
            </div>
            <div className="account-v2-credit-stat-content">
              <p className="account-v2-credit-stat-label">Límite Total</p>
              <p className="account-v2-credit-stat-value">${mockCredit.limit.toFixed(2)}</p>
            </div>
          </div>
          
          <div className="account-v2-credit-stat">
            <div className="account-v2-credit-stat-icon">
              <span className="material-symbols-outlined">trending_down</span>
            </div>
            <div className="account-v2-credit-stat-content">
              <p className="account-v2-credit-stat-label">Saldo Deudor</p>
              <p className="account-v2-credit-stat-value negative">${mockCredit.debt.toFixed(2)}</p>
            </div>
          </div>
          
          <div className="account-v2-credit-stat">
            <div className="account-v2-credit-stat-icon">
              <span className="material-symbols-outlined">percent</span>
            </div>
            <div className="account-v2-credit-stat-content">
              <p className="account-v2-credit-stat-label">Tasa de Uso</p>
              <p className="account-v2-credit-stat-value">
                {((mockCredit.debt / mockCredit.limit) * 100).toFixed(1)}%
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Acciones Rápidas */}
      <div className="account-v2-credit-actions">
        <button className="account-v2-credit-action-btn primary">
          <span className="material-symbols-outlined">payments</span>
          <span>Realizar Abono</span>
        </button>
        <button className="account-v2-credit-action-btn">
          <span className="material-symbols-outlined">request_quote</span>
          <span>Solicitar Aumento</span>
        </button>
        <button className="account-v2-credit-action-btn">
          <span className="material-symbols-outlined">history</span>
          <span>Ver Historial Completo</span>
        </button>
      </div>

      {/* Historial de Transacciones */}
      <div className="account-v2-transactions">
        <div className="account-v2-transactions-header">
          <h2 className="account-v2-transactions-title">Movimientos Recientes</h2>
          <button className="account-v2-transactions-filter">
            <span className="material-symbols-outlined">download</span>
            Exportar
          </button>
        </div>
        
        <div className="account-v2-transactions-table">
          <div className="account-v2-transactions-header-row">
            <div className="account-v2-transactions-header-cell">Fecha</div>
            <div className="account-v2-transactions-header-cell">Concepto</div>
            <div className="account-v2-transactions-header-cell">Monto</div>
            <div className="account-v2-transactions-header-cell">Saldo</div>
          </div>
          
          {mockCredit.history.map((tx, idx) => {
            const isPayment = tx.type === 'payment';
            const sign = isPayment ? '+' : '-';
            
            return (
              <div key={idx} className="account-v2-transaction-row">
                <div className="account-v2-transaction-cell date">{tx.date}</div>
                <div className="account-v2-transaction-cell concept">
                  <span className="account-v2-transaction-icon">
                    <span className="material-symbols-outlined">
                      {isPayment ? 'payments' : 'shopping_cart'}
                    </span>
                  </span>
                  {tx.concept}
                </div>
                <div className={`account-v2-transaction-cell amount ${isPayment ? 'positive' : 'negative'}`}>
                  {sign}${Math.abs(tx.amount).toFixed(2)}
                </div>
                <div className="account-v2-transaction-cell balance">
                  ${(mockCredit.limit - mockCredit.debt + (isPayment ? tx.amount : -tx.amount)).toFixed(2)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  </AccountLayoutV2>
);