// contexts/AuthContext.js - Contexto de autenticação
import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('melhor_amigo_token');
    const usuarioSalvo = localStorage.getItem('melhor_amigo_usuario');
    if (token && usuarioSalvo) {
      try {
        setUsuario(JSON.parse(usuarioSalvo));
      } catch {
        logout();
      }
    }
    setCarregando(false);
  }, []);

  async function login(email, senha) {
    const res = await api.post('/auth/login', { email, senha });
    const { token, usuario: u } = res.data;
    localStorage.setItem('melhor_amigo_token', token);
    localStorage.setItem('melhor_amigo_usuario', JSON.stringify(u));
    setUsuario(u);
    return u;
  }

  function logout() {
    localStorage.removeItem('melhor_amigo_token');
    localStorage.removeItem('melhor_amigo_usuario');
    setUsuario(null);
  }

  return (
    <AuthContext.Provider value={{ usuario, login, logout, carregando }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
