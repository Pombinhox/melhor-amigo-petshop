// components/Navbar.js
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const [menuAberto, setMenuAberto] = useState(false);
  const [rolado, setRolado] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setRolado(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuAberto(false);
  }, [location]);

  const links = [
    { to: '/', label: 'Início' },
    { to: '/produtos', label: 'Produtos' },
    { to: '/galeria', label: 'Galeria' },
    { to: '/contato', label: 'Contato' },
  ];

  return (
    <nav className={`navbar ${rolado ? 'navbar--rolado' : ''}`}>
      <div className="navbar__container">
        <Link to="/" className="navbar__logo">
          <span className="navbar__logo-icone">🐾</span>
          <span className="navbar__logo-texto">
            Melhor <strong>Amigo</strong>
          </span>
        </Link>

        <ul className={`navbar__links ${menuAberto ? 'navbar__links--aberto' : ''}`}>
          {links.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className={`navbar__link ${location.pathname === link.to ? 'navbar__link--ativo' : ''}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/crm" className="btn btn-primario navbar__btn-crm">
              🔐 CRM
            </Link>
          </li>
        </ul>

        <button
          className={`navbar__hamburger ${menuAberto ? 'navbar__hamburger--aberto' : ''}`}
          onClick={() => setMenuAberto(!menuAberto)}
          aria-label="Menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}
