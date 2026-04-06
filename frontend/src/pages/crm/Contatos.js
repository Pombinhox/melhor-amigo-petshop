// pages/crm/Contatos.js
import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import CRMLayout from './CRMLayout';
import './Contatos.css';

export default function CRMContatos() {
  const [contatos, setContatos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [selecionado, setSelecionado] = useState(null);
  const [filtro, setFiltro] = useState('todos');

  function carregar() {
    setCarregando(true);
    const params = filtro === 'todos' ? '' : `?lido=${filtro === 'lidos'}`;
    api.get(`/contato${params}`)
      .then(r => setContatos(r.data.contatos || []))
      .catch(() => {})
      .finally(() => setCarregando(false));
  }

  useEffect(() => { carregar(); }, [filtro]);

  async function marcarLido(id) {
    await api.put(`/contato/${id}/lido`);
    setContatos(cs => cs.map(c => c.id === id ? { ...c, lido: true } : c));
    if (selecionado?.id === id) setSelecionado(s => ({ ...s, lido: true }));
  }

  async function excluir(id) {
    if (!window.confirm('Excluir esta mensagem? Esta ação não pode ser desfeita.')) return;
    await api.delete(`/contato/${id}`);
    setContatos(cs => cs.filter(c => c.id !== id));
    if (selecionado?.id === id) setSelecionado(null);
  }

  return (
    <CRMLayout titulo="Contatos & Mensagens">
      <div className="crm-contatos">
        {/* Filtros */}
        <div className="crm__card" style={{padding: '16px 24px', marginBottom: 20}}>
          <div className="contatos-filtros">
            {[['todos', '📋 Todos'], ['nao-lidos', '📬 Não Lidos'], ['lidos', '✓ Lidos']].map(([val, label]) => (
              <button
                key={val}
                className={`contatos-filtros__btn ${filtro === val ? 'contatos-filtros__btn--ativo' : ''}`}
                onClick={() => setFiltro(val)}
              >
                {label}
              </button>
            ))}
            <span className="contatos-total">{contatos.length} mensagem(ns)</span>
          </div>
        </div>

        <div className="contatos-layout">
          {/* Lista */}
          <div className="crm__card contatos-lista-box">
            <h3 className="crm__card-titulo">Mensagens Recebidas</h3>
            {carregando ? (
              <div className="loading"><div className="spinner"></div></div>
            ) : contatos.length === 0 ? (
              <div style={{textAlign:'center', padding:'40px 20px', color:'var(--cinza)'}}>
                <span style={{fontSize:'3rem', display:'block', marginBottom:12}}>📭</span>
                Nenhuma mensagem encontrada.
              </div>
            ) : (
              <div className="contatos-lista">
                {contatos.map(c => (
                  <div
                    key={c.id}
                    className={`contato-item ${!c.lido ? 'contato-item--nao-lido' : ''} ${selecionado?.id === c.id ? 'contato-item--selecionado' : ''}`}
                    onClick={() => { setSelecionado(c); if (!c.lido) marcarLido(c.id); }}
                  >
                    <div className="contato-item__avatar">
                      {c.nome.charAt(0).toUpperCase()}
                    </div>
                    <div className="contato-item__info">
                      <div className="contato-item__nome">
                        {c.nome}
                        {!c.lido && <span className="contato-item__dot"></span>}
                      </div>
                      <div className="contato-item__preview">{c.mensagem.slice(0, 60)}...</div>
                      <div className="contato-item__data">{new Date(c.criado_em).toLocaleDateString('pt-BR')}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Detalhe */}
          <div className="crm__card contatos-detalhe">
            {selecionado ? (
              <>
                <div className="contatos-detalhe__header">
                  <div>
                    <h3>{selecionado.nome}</h3>
                    <span className={`crm__badge ${selecionado.lido ? 'crm__badge--lido' : 'crm__badge--nao-lido'}`}>
                      {selecionado.lido ? '✓ Lido' : '● Novo'}
                    </span>
                  </div>
                  <button className="crm__btn crm__btn--excluir" onClick={() => excluir(selecionado.id)}>
                    🗑️ Excluir
                  </button>
                </div>

                <div className="contatos-detalhe__campos">
                  <div className="contatos-detalhe__campo">
                    <label>Email</label>
                    <a href={`mailto:${selecionado.email}`}>{selecionado.email}</a>
                  </div>
                  {selecionado.telefone && (
                    <div className="contatos-detalhe__campo">
                      <label>Telefone</label>
                      <a href={`tel:${selecionado.telefone}`}>{selecionado.telefone}</a>
                    </div>
                  )}
                  <div className="contatos-detalhe__campo">
                    <label>Data de envio</label>
                    <span>{new Date(selecionado.criado_em).toLocaleString('pt-BR')}</span>
                  </div>
                  <div className="contatos-detalhe__campo">
                    <label>Newsletter</label>
                    <span>{selecionado.newsletter ? '✅ Sim' : '❌ Não'}</span>
                  </div>
                </div>

                <div className="contatos-detalhe__mensagem">
                  <label>Mensagem</label>
                  <p>{selecionado.mensagem}</p>
                </div>

                <div style={{marginTop:20, display:'flex', gap:10}}>
                  <a href={`mailto:${selecionado.email}?subject=Re: Mensagem Melhor Amigo`} className="crm__btn crm__btn--ver">
                    ✉️ Responder por Email
                  </a>
                  {!selecionado.lido && (
                    <button className="crm__btn crm__btn--salvar" onClick={() => marcarLido(selecionado.id)}>
                      ✓ Marcar como lido
                    </button>
                  )}
                </div>
              </>
            ) : (
              <div className="contatos-detalhe__vazio">
                <span>💬</span>
                <p>Selecione uma mensagem para visualizar</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </CRMLayout>
  );
}
