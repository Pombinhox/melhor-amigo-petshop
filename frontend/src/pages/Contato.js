// pages/Contato.js
import React, { useState } from 'react';
import api from '../services/api';
import './Contato.css';

export default function Contato() {
  const [form, setForm] = useState({ nome: '', email: '', telefone: '', mensagem: '', newsletter: false });
  const [status, setStatus] = useState(null); // 'sucesso' | 'erro'
  const [enviando, setEnviando] = useState(false);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setEnviando(true);
    setStatus(null);
    try {
      await api.post('/contato', form);
      setStatus('sucesso');
      setForm({ nome: '', email: '', telefone: '', mensagem: '', newsletter: false });
    } catch (err) {
      setStatus({ tipo: 'erro', msg: err.response?.data?.erro || 'Erro ao enviar. Tente novamente.' });
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="pagina-contato">
      {/* HERO */}
      <section className="pagina-hero pagina-hero--contato">
        <div className="container">
          <span className="badge-verde">📞 Fale conosco</span>
          <h1 className="pagina-hero__titulo">Entre em Contato</h1>
          <p className="pagina-hero__sub">
            Tire suas dúvidas, agende serviços ou solicite mais informações
          </p>
        </div>
      </section>

      <div className="container contato__corpo">
        <div className="contato__grid">
          {/* Formulário */}
          <div className="contato__form-box">
            <h2>Envie uma mensagem</h2>
            <p>Responderemos em até 24 horas úteis.</p>

            {status === 'sucesso' && (
              <div className="alerta alerta-sucesso">
                ✅ Mensagem enviada com sucesso! Em breve entraremos em contato.
              </div>
            )}
            {status?.tipo === 'erro' && (
              <div className="alerta alerta-erro">❌ {status.msg}</div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid-2">
                <div className="form-grupo">
                  <label>Nome completo *</label>
                  <input name="nome" value={form.nome} onChange={handleChange} placeholder="Seu nome" required />
                </div>
                <div className="form-grupo">
                  <label>Email *</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="seu@email.com" required />
                </div>
              </div>
              <div className="form-grupo">
                <label>Telefone</label>
                <input name="telefone" value={form.telefone} onChange={handleChange} placeholder="(71) 99999-0000" />
              </div>
              <div className="form-grupo">
                <label>Mensagem *</label>
                <textarea name="mensagem" value={form.mensagem} onChange={handleChange} placeholder="Descreva como podemos ajudar..." rows={5} required />
              </div>
              <div className="form-grupo form-grupo--checkbox">
                <label className="checkbox-label">
                  <input type="checkbox" name="newsletter" checked={form.newsletter} onChange={handleChange} />
                  <span>Quero receber novidades e promoções por email 🎉</span>
                </label>
              </div>
              <button type="submit" className="btn btn-primario contato__btn-enviar" disabled={enviando}>
                {enviando ? '⏳ Enviando...' : '📨 Enviar Mensagem'}
              </button>
            </form>
          </div>

          {/* Informações */}
          <div className="contato__info">
            <div className="contato__info-card">
              <span>📍</span>
              <div>
                <h4>Endereço</h4>
                <p>Rua dos Animais, 123<br />Bairro Pituba<br />Salvador — BA, CEP 41810-001</p>
              </div>
            </div>
            <div className="contato__info-card">
              <span>📞</span>
              <div>
                <h4>Telefone</h4>
                <p>(71) 99999-0000<br />(71) 3333-0000</p>
              </div>
            </div>
            <div className="contato__info-card">
              <span>✉️</span>
              <div>
                <h4>Email</h4>
                <p>contato@melhoramigo.com.br</p>
              </div>
            </div>
            <div className="contato__info-card">
              <span>🕐</span>
              <div>
                <h4>Horário de Funcionamento</h4>
                <p>Segunda a Sexta: 8h às 18h<br />Sábado: 8h às 14h<br />Domingo: Fechado</p>
              </div>
            </div>

            <div className="contato__mapa">
              <div className="contato__mapa-placeholder">
                <span>🗺️</span>
                <p>Mapa do Google Maps<br /><small>Configure sua API Key</small></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
