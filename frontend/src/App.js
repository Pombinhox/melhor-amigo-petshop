// App.js - Roteamento principal
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';

// Páginas públicas
import Home from './pages/Home';
import Produtos from './pages/Produtos';
import Galeria from './pages/Galeria';
import Contato from './pages/Contato';

// CRM
import CRMLogin from './pages/crm/Login';
import CRMDashboard from './pages/crm/Dashboard';
import CRMContatos from './pages/crm/Contatos';
import CRMProdutos from './pages/crm/Produtos';
import CRMGaleria from './pages/crm/Galeria';

// Componentes de layout
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function RotaProtegida({ children }) {
  const { usuario, carregando } = useAuth();
  if (carregando) return <div className="loading"><div className="spinner"></div> Carregando...</div>;
  if (!usuario) return <Navigate to="/crm/login" replace />;
  return children;
}

function LayoutPublico({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Rotas públicas */}
          <Route path="/" element={<LayoutPublico><Home /></LayoutPublico>} />
          <Route path="/produtos" element={<LayoutPublico><Produtos /></LayoutPublico>} />
          <Route path="/galeria" element={<LayoutPublico><Galeria /></LayoutPublico>} />
          <Route path="/contato" element={<LayoutPublico><Contato /></LayoutPublico>} />

          {/* CRM */}
          <Route path="/crm/login" element={<CRMLogin />} />
          <Route path="/crm" element={<RotaProtegida><CRMDashboard /></RotaProtegida>} />
          <Route path="/crm/contatos" element={<RotaProtegida><CRMContatos /></RotaProtegida>} />
          <Route path="/crm/produtos" element={<RotaProtegida><CRMProdutos /></RotaProtegida>} />
          <Route path="/crm/galeria" element={<RotaProtegida><CRMGaleria /></RotaProtegida>} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
