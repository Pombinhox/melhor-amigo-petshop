// components/Footer.js
import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__ondas">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#1e6636"/>
        </svg>
      </div>

      <div className="footer__corpo">
        <div className="container">
          <div className="footer__grid">
            <div className="footer__marca">
              <div className="footer__logo">
                <span>🐾</span>
                <span>Melhor <strong>Amigo</strong></span>
              </div>
              <p>Cuidado, amor e qualidade para o seu melhor amigo. Porque seu pet merece o melhor.</p>
              <div className="footer__redes">
                <a href="#!" aria-label="Instagram">📷</a>
                <a href="#!" aria-label="Facebook">👤</a>
                <a href="#!" aria-label="WhatsApp">💬</a>
              </div>
            </div>

            <div className="footer__coluna">
              <h4>Navegação</h4>
              <ul>
                <li><Link to="/">Início</Link></li>
                <li><Link to="/produtos">Produtos</Link></li>
                <li><Link to="/galeria">Galeria</Link></li>
                <li><Link to="/contato">Contato</Link></li>
              </ul>
            </div>

            <div className="footer__coluna">
              <h4>Serviços</h4>
              <ul>
                <li><span>🛁 Banho & Tosa</span></li>
                <li><span>🦴 Ração Premium</span></li>
                <li><span>🎾 Brinquedos</span></li>
                <li><span>🧴 Produtos de Higiene</span></li>
              </ul>
            </div>

            <div className="footer__coluna">
              <h4>Contato</h4>
              <ul>
                <li>📍 Rua dos Animais, 123<br/>Salvador — BA</li>
                <li>📞 (71) 99999-0000</li>
                <li>✉️ contato@melhoramigo.com.br</li>
                <li>🕐 Seg–Sex: 8h às 18h<br/>Sáb: 8h às 14h</li>
              </ul>
            </div>
          </div>

          <div className="footer__rodape">
            <p>© {new Date().getFullYear()} Melhor Amigo Petshop. Todos os direitos reservados.</p>
            <Link to="/crm/login" className="footer__crm-link">Área Administrativa</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
