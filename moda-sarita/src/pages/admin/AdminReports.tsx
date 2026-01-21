import { BarChart3, FileText } from 'lucide-react';

export const AdminReports = () => {
  return (
    <div>
      <h1 className="account-title">Reportes y Analíticas</h1>

      <div className="checkout-section">
        <h2 className="checkout-section-title">
          <BarChart3 className="section-icon" style={{ marginRight: '0.5rem' }} /> 
          Ventas Mensuales
        </h2>
        
        <div style={{ height: '300px', background: '#f9fafb', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-gray)', border: '1px dashed var(--color-border)', borderRadius: '8px', marginBottom: '2rem' }}>
          [Gráfica de Ventas Aquí]
        </div>

        <div className="dashboard-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
           <div className="dashboard-card dashboard-card-blue">
              <div className="dashboard-card-label">TICKET PROMEDIO</div>
              <div className="dashboard-card-value">$450.00</div>
           </div>
           <div className="dashboard-card dashboard-card-green">
              <div className="dashboard-card-label">TOTAL VENTAS MES</div>
              <div className="dashboard-card-value">$45,200.00</div>
           </div>
        </div>

        <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--color-border)' }}>
          <button className="button button-outline"><FileText size={18} style={{marginRight: '5px'}}/> Exportar CSV</button>
          <button className="button button-outline"><FileText size={18} style={{marginRight: '5px'}}/> Exportar PDF</button>
        </div>
      </div>
    </div>
  );
};