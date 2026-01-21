import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// --- LAYOUTS ---
import { MainLayout } from './components/layout/MainLayout';
import { AdminLayout } from './components/layout/AdminLayout';

// --- PAGES: TIENDA PÚBLICA ---
import { Home } from './pages/Home';
import { Catalog } from './pages/Catalog';
import { ProductDetail } from './pages/ProductDetail';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { Login, Register } from './pages/Auth';
import { AccountDashboard, AccountOrders, AccountApartados, AccountCredits } from './pages/Account';
import { ContactPage, FAQPage, PrivacyPage } from './pages/StaticPages';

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
          <MainLayout>
            <Routes>
              {/* Rutas Públicas */}
              <Route path="/" element={<Home />} />
              <Route path="/catalog" element={<Catalog />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              
              {/* Rutas de Autenticación Cliente */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Rutas Protegidas Cliente */}
              <Route path="/checkout" element={<Checkout />} />
              
              {/* Rutas de Cuenta Cliente */}
              <Route path="/account" element={<AccountDashboard />} />
              <Route path="/account/orders" element={<AccountOrders />} />
              <Route path="/account/apartados" element={<AccountApartados />} />
              <Route path="/account/credits" element={<AccountCredits />} />

              {/* Páginas Estáticas */}
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/faq" element={<FAQPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />

              {/* 404 Fallback (Dentro de la tienda) */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </MainLayout>
        } />

      </Routes>
    </BrowserRouter>
  );
};

export default App;