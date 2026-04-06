// pages/crm/CRMLayout.js
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './CRMLayout.css';

const MENU = [
  { to: '/crm', label: 'Dashboard', icone: '📊', exact: true },
  { to: '/crm/contatos', label: 'Contatos', icone: '💬' },
  { to: '/crm/produtos', label: 'Produtos', icone: '🛒' },
  { to: '/crm/galeria', label: 'Galeria', icone: '📸' },
];

export default function CRMLayout({ children, titulo }) {
  const { usuario, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarAberta, setSidebarAberta] = useState(false);

  function handleLogout() {
    logout();
    navigate('/crm/login');
  }

  return (
    <div className="crm">
      {/* Sidebar */}
      <aside className={`crm__sidebar ${sidebarAberta ? 'crm__sidebar--aberta' : ''}`}>
        <div className="crm__sidebar-logo">
          <span>🐾</span>
          <div>
            <strong>Melhor Amigo</strong>
            <span>Painel Admin</span>
          </div>
        </div>

        <nav className="crm__nav">
          {MENU.map(item => {
            const ativo = item.exact
              ? location.pathname === item.to
              : location.pathname.startsWith(item.to) && item.to !== '/crm';
            const ativoExato = item.exact && location.pathname === item.to;
            const isAtivo = item.exact ? ativoExato : location.pathname.startsWith(item.to);

            return (
              <Link
                key={item.to}
                to={item.to}
                className={`crm__nav-link ${isAtivo ? 'crm__nav-link--ativo' : ''}`}
                onClick={() => setSidebarAberta(false)}
              >
                <span className="crm__nav-icone">{item.icone}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="crm__sidebar-footer">
          <div className="crm__usuario">
            <div className="crm__usuario-avatar">
              {usuario?.nome?.charAt(0).toUpperCase()}
            </div>
            <div>
              <strong>{usuario?.nome}</strong>
              <span>{usuario?.email}</span>
            </div>
          </div>
          <div style={{display:'flex', gap:8, marginTop:12}}>
            <Link to="/" className="crm__btn-site" target="_blank">🌐 Site</Link>
            <button onClick={handleLogout} className="crm__btn-logout">🚪 Sair</button>
          </div>
        </div>
      </aside>

      {/* Overlay mobile */}
      {sidebarAberta && (
        <div className="crm__overlay" onClick={() => setSidebarAberta(false)} />
      )}

      {/* Conteúdo principal */}
      <main className="crm__main">
        <header className="crm__header">
          <button className="crm__hamburger" onClick={() => setSidebarAberta(!sidebarAberta)}>
            ☰
          </button>
          <h1 className="crm__titulo-pagina">{titulo}</h1>
          <div className="crm__header-right">
            <span className="crm__header-usuario">Olá, {usuario?.nome?.split(' ')[0]}! 👋</span>
          </div>
        </header>
        <div className="crm__conteudo">
          {children}
        </div>
      </main>
    </div>
  );
}
