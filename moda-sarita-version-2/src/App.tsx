import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// LAYOUTS
import { MainLayoutV2 } from './components/layout/MainLayout';
import { AdminLayout } from './components/layout/AdminLayout';

// PAGES ADMIN
import { AdminLogin } from './pages/admin/AdminLogin';
import Dashboard from './pages/admin/Dashboard';
import POS from './pages/admin/POS';
import Inventory from './pages/admin/Inventory';
import { OrdersManager } from './pages/admin/OrdersManager';
import AdminUsers from './pages/admin/AdminUsers';
import { AdminSettings } from './pages/admin/AdminSettings';
import AdminReports from './pages/admin/AdminReports';
import AdminMarketing from './pages/admin/AdminMarketing';
import { AdminCustomers } from './pages/admin/AdminCustomers';
import AdminPanel from './pages/admin/AdminPanel';

// PAGES TIENDA (Simplificado para el ejemplo)
import { HomeV2 } from './pages/Home';
// ... importar las demás páginas de tienda aquí ...

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* ==============================================================
            🔐 MUNDO ADMIN (Independiente)
           ============================================================== */}
        <Route path="/admin/login" element={<AdminLogin />} />
        
        {/* Agrupamos las rutas de admin para que todas usen AdminLayout */}
        <Route path="/admin" element={<Navigate to="/admin" replace />} />
        
        <Route path="/admin/*" element={
          <AdminLayout role="admin">
            <Routes>
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="pos" element={<POS />} />
              <Route path="inventory" element={<Inventory />} />
              <Route path="orders" element={<OrdersManager />} />
              <Route path="users" element={<AdminUsers />} />
              <Route path="settings" element={<AdminSettings />} />
              <Route path="reports" element={<AdminReports />} />
              <Route path="marketing" element={<AdminMarketing />} />
              <Route path="customers" element={<AdminCustomers />} />
              <Route path="panel" element={<AdminPanel />} />
            </Routes>
          </AdminLayout>
        } />

        {/* ==============================================================
            🛍️ MUNDO TIENDA (Solo si NO empieza con /admin)
           ============================================================== */}
        <Route path="/*" element={
          <MainLayoutV2>
            <Routes>
              <Route path="/" element={<HomeV2 />} />
              {/* Aquí van todas tus rutas de tienda: /catalog, /cart, etc. */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </MainLayoutV2>
        } />
      </Routes>
    </BrowserRouter>
  );
};

export default App;