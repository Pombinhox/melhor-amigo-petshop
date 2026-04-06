// pages/crm/Login.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './Login.css';

export default function CRMLogin() {
  const [form, setForm] = useState({ email: '', senha: '' });
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setErro('');
    setCarregando(true);
    try {
      await login(form.email, form.senha);
      navigate('/crm');
    } catch (err) {
      setErro(err.response?.data?.erro || 'Email ou senha incorretos.');
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="login-page">
      <div className="login__bg">
        <div className="login__bolha login__bolha--1"></div>
        <div className="login__bolha login__bolha--2"></div>
      </div>

      <div className="login__caixa">
        <div className="login__logo">
          <span>🐾</span>
          <div>
            <strong>Melhor Amigo</strong>
            <p>Painel Administrativo</p>
          </div>
        </div>

        <h2>Bem-vindo de volta!</h2>
        <p className="login__sub">Faça login para acessar o CRM</p>

        {erro && <div className="alerta alerta-erro">{erro}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-grupo">
            <label>Email</label>
            <input
              type="email"
              value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              placeholder="admin@melhoramigo.com"
              required
              autoFocus
            />
          </div>
          <div className="form-grupo">
            <label>Senha</label>
            <input
              type="password"
              value={form.senha}
              onChange={e => setForm(f => ({ ...f, senha: e.target.value }))}
              placeholder="••••••••"
              required
            />
          </div>
          <button type="submit" className="btn btn-primario login__btn" disabled={carregando}>
            {carregando ? '⏳ Entrando...' : '🔐 Entrar'}
          </button>
        </form>

        <div className="login__dica">
          <strong>Credenciais padrão:</strong><br />
          Email: admin@melhoramigo.com<br />
          Senha: admin123
        </div>

        <a href="/" className="login__voltar">← Voltar para o site</a>
      </div>
    </div>
  );
}
