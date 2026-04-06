// pages/crm/Dashboard.js
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import CRMLayout from './CRMLayout';
import './Dashboard.css';

export default function CRMDashboard() {
  const [stats, setStats] = useState({ contatos: 0, produtos: 0, galeria: 0, naoLidos: 0 });
  const [contatosRecentes, setContatosRecentes] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/contato'),
      api.get('/produtos'),
      api.get('/galeria'),
      api.get('/contato?lido=false'),
    ]).then(([c, p, g, nl]) => {
      setStats({
        contatos: c.data.total || c.data.contatos?.length || 0,
        produtos: p.data.length,
        galeria: g.data.length,
        naoLidos: nl.data.total || nl.data.contatos?.length || 0,
      });
      setContatosRecentes((c.data.contatos || []).slice(0, 5));
    }).catch(() => {}).finally(() => setCarregando(false));
  }, []);

  const CARDS = [
    { label: 'Total de Contatos', valor: stats.contatos, icone: '💬', cor: '#4caf70', link: '/crm/contatos' },
    { label: 'Mensagens Não Lidas', valor: stats.naoLidos, icone: '📬', cor: '#ff9800', link: '/crm/contatos' },
    { label: 'Produtos Cadastrados', valor: stats.produtos, icone: '🛒', cor: '#2196f3', link: '/crm/produtos' },
    { label: 'Fotos na Galeria', valor: stats.galeria, icone: '📸', cor: '#9c27b0', link: '/crm/galeria' },
  ];

  return (
    <CRMLayout titulo="Dashboard">
      <div className="dashboard">
        {carregando ? (
          <div className="loading"><div className="spinner"></div> Carregando dados...</div>
        ) : (
          <>
            {/* Cards de estatísticas */}
            <div className="dashboard__stats">
              {CARDS.map(card => (
                <Link to={card.link} key={card.label} className="dashboard__stat-card">
                  <div className="dashboard__stat-icone" style={{background: card.cor + '20', color: card.cor}}>
                    {card.icone}
                  </div>
                  <div>
                    <div className="dashboard__stat-valor">{card.valor}</div>
                    <div className="dashboard__stat-label">{card.label}</div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Ações rápidas */}
            <div className="crm__card">
              <h3 className="crm__card-titulo">⚡ Ações Rápidas</h3>
              <div className="dashboard__acoes">
                <Link to="/crm/produtos" className="dashboard__acao">
                  <span>➕</span> Novo Produto
                </Link>
                <Link to="/crm/galeria" className="dashboard__acao">
                  <span>🖼️</span> Adicionar Foto
                </Link>
                <Link to="/crm/contatos" className="dashboard__acao">
                  <span>💬</span> Ver Mensagens
                </Link>
                <Link to="/" target="_blank" className="dashboard__acao">
                  <span>🌐</span> Ver Site
                </Link>
              </div>
            </div>

            {/* Contatos recentes */}
            <div className="crm__card">
              <h3 className="crm__card-titulo">📬 Últimas Mensagens</h3>
              {contatosRecentes.length === 0 ? (
                <p style={{color: 'var(--cinza)', textAlign:'center', padding: '32px 0'}}>
                  Nenhuma mensagem recebida ainda.
                </p>
              ) : (
                <table className="crm__tabela">
                  <thead>
                    <tr>
                      <th>Nome</th>
                      <th>Email</th>
                      <th>Data</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {contatosRecentes.map(c => (
                      <tr key={c.id}>
                        <td><strong>{c.nome}</strong></td>
                        <td>{c.email}</td>
                        <td>{new Date(c.criado_em).toLocaleDateString('pt-BR')}</td>
                        <td>
                          <span className={`crm__badge ${c.lido ? 'crm__badge--lido' : 'crm__badge--nao-lido'}`}>
                            {c.lido ? '✓ Lido' : '● Novo'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              <div style={{textAlign:'right', marginTop:16}}>
                <Link to="/crm/contatos" className="crm__btn crm__btn--ver">
                  Ver todos os contatos →
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
    </CRMLayout>
  );
}
