import { TrendingUp, Archive, ClipboardList } from 'lucide-react';

export const Dashboard = () => {
  return (
    <div className="home-container">
      <h1 className="account-title">Resumen del Día</h1>

      {/* KPIs */}
      <div className="dashboard-grid">
        <div className="dashboard-card dashboard-card-pink">
          <div className="dashboard-card-label">VENTAS DEL DÍA</div>
          <div className="dashboard-card-value">$12,450.00</div>
          <div style={{ fontSize: '0.8rem', marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <TrendingUp size={16} /> +15% vs ayer
          </div>
        </div>

        <div className="dashboard-card dashboard-card-blue">
          <div className="dashboard-card-label">PRODUCTOS BAJO STOCK</div>
          <div className="dashboard-card-value">8</div>
          <div style={{ fontSize: '0.8rem', marginTop: '0.5rem', color: '#1e3a8a' }}>
            Requieren reorden inmediata
          </div>
        </div>

        <div className="dashboard-card dashboard-card-green">
          <div className="dashboard-card-label">TAREAS PENDIENTES</div>
          <div className="dashboard-card-value">3</div>
          <div style={{ fontSize: '0.8rem', marginTop: '0.5rem', color: '#065f46' }}>
            2 Pedidos web por enviar
          </div>
        </div>
      </div>

      {/* Tablas de Resumen Rápido */}
      <div className="checkout-section">
        <h3 className="checkout-section-title">
          <Archive className="section-icon" style={{marginRight: '0.5rem'}} /> Alertas de Inventario
        </h3>
        <table className="transactions-table">
          <thead>
            <tr>
              <th>Producto</th>
              <th>SKU</th>
              <th>Stock Actual</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Vestido Floral Verano</td>
              <td>VS-001</td>
              <td className="text-red" style={{ fontWeight: 'bold' }}>2 u.</td>
              <td><button className="btn-outline-sm">Reabastecer</button></td>
            </tr>
            <tr>
              <td>Blusa Seda Rosa</td>
              <td>BL-045</td>
              <td className="text-red" style={{ fontWeight: 'bold' }}>1 u.</td>
              <td><button className="btn-outline-sm">Reabastecer</button></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="checkout-section">
        <h3 className="checkout-section-title">
          <ClipboardList className="section-icon" style={{marginRight: '0.5rem'}} /> Pedidos Web Recientes
        </h3>
        <div className="orders-list">
          <div className="order-header" style={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '0.5rem' }}>
            <span className="order-id">#WEB-2023</span>
            <span className="status-procesando order-status">Por Empaquetar</span>
            <span>$850.00</span>
          </div>
          <div className="order-header" style={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '0.5rem' }}>
            <span className="order-id">#WEB-2022</span>
            <span className="status-procesando order-status">Por Empaquetar</span>
            <span>$1,200.00</span>
          </div>
        </div>
      </div>
    </div>
  );
};