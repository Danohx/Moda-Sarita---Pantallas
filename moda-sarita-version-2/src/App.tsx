import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// --- LAYOUTS ---
import { MainLayoutV2 } from './components/layout/MainLayout';
import { AdminLayout } from './components/layout/AdminLayout';

// --- PAGES: TIENDA PÚBLICA ---
import { HomeV2 } from './pages/Home';
import { CatalogV2 } from './pages/Catalog';
import { ProductDetailV2 } from './pages/ProductDetail';
import { CartV2 } from './pages/Cart';
import { CheckoutV2 } from './pages/Checkout';
import { LoginV2, RegisterV2 } from './pages/Auth';
import { AccountDashboardV2, AccountOrdersV2, AccountApartadosV2, AccountCreditsV2 } from './pages/Account';
import { ContactPageV2, FAQPage, PrivacyPage } from './pages/StaticPages';

// --- PAGES: ADMIN (Nuevas) ---
import { AdminLogin } from './pages/admin/AdminLogin';
import { Dashboard } from './pages/admin/Dashboard';
import { POS } from './pages/admin/POS';
import { Inventory } from './pages/admin/Inventory';
import { OrdersManager } from './pages/admin/OrdersManager';
// import { AdminUsers } from './pages/admin/AdminUsers';
import { AdminSettings } from './pages/admin/AdminSettings';
import { AdminReports } from './pages/admin/AdminReports';
import { AdminMarketing } from './pages/admin/AdminMarketing';
import { AdminCustomers } from './pages/admin/AdminCustomers';

// import { AdminCustomers } from './pages/admin/AdminCustomers'; // (Opcional si aún no la creas, usa un placeholder)

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* ==============================================================
            🔐 MUNDO ADMIN (Sin Navbar/Footer de tienda)
           ============================================================== */}
        
        {/* 1. Login Admin (Pantalla Limpia) */}
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* 2. Panel Admin (Usa AdminLayout) */}
        <Route path="/admin/dashboard" element={
          <AdminLayout role="admin"> <Dashboard /> </AdminLayout>
        } />

        <Route path="/admin/pos" element={
          <AdminLayout role="admin"> <POS /> </AdminLayout>
        } />

        <Route path="/admin/inventory" element={
          <AdminLayout role="admin"> <Inventory /> </AdminLayout>
        } />

        <Route path="/admin/orders" element={
          <AdminLayout role="admin"> <OrdersManager /> </AdminLayout>
        } />

        {/* Rutas Admin Específicas */}
        {/* <Route path="/admin/users" element={
          <AdminLayout role="admin"> <AdminUsers /> </AdminLayout>
        } /> */}

        <Route path="/admin/settings" element={
          <AdminLayout role="admin"> <AdminSettings /> </AdminLayout>
        } />

        <Route path="/admin/reports" element={
          <AdminLayout role="admin"> <AdminReports /> </AdminLayout>
        } />

        <Route path="/admin/marketing" element={
          <AdminLayout role="admin"> <AdminMarketing /> </AdminLayout>
        } />

        {/* Placeholder para clientes si no tienes el archivo aún */}
        <Route path="/admin/customers" element={
          <AdminLayout role="admin"> <AdminCustomers /> </AdminLayout>
        } />


        {/* ==============================================================
            🛍️ MUNDO TIENDA (Usa MainLayout)
            El truco es usar "/*" para que todo lo demás caiga aquí dentro
           ============================================================== */}
        <Route path="/*" element={
          <MainLayoutV2>
            <Routes>
              {/* Rutas Públicas */}
              <Route path="/" element={<HomeV2 />} />
              <Route path="/catalog" element={<CatalogV2 />} />
              <Route path="/product/:id" element={<ProductDetailV2 />} />
              <Route path="/cart" element={<CartV2 />} />
              
              {/* Rutas de Autenticación Cliente */}
              <Route path="/login" element={<LoginV2 />} />
              <Route path="/register" element={<RegisterV2 />} />

              {/* Rutas Protegidas Cliente */}
              <Route path="/checkout" element={<CheckoutV2 />} />
              
              {/* Rutas de Cuenta Cliente */}
              <Route path="/account" element={<AccountDashboardV2 />} />
              <Route path="/account/orders" element={<AccountOrdersV2 />} />
              <Route path="/account/apartados" element={<AccountApartadosV2 />} />
              <Route path="/account/credits" element={<AccountCreditsV2 />} />

              {/* Páginas Estáticas */}
              <Route path="/contact" element={<ContactPageV2 />} />
              <Route path="/faq" element={<FAQPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />

              {/* 404 Fallback (Dentro de la tienda) */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </MainLayoutV2>
        } />

      </Routes>
    </BrowserRouter>
  );
};

export default App;