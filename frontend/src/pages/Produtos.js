// pages/Produtos.js
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import './Produtos.css';

const CATEGORIAS = [
  { valor: '', label: 'Todos', icone: '🐾' },
  { valor: 'racao', label: 'Ração Premium', icone: '🦴' },
  { valor: 'tosa', label: 'Tosa Especializada', icone: '✂️' },
  { valor: 'banho', label: 'Banho Relaxante', icone: '🛁' },
  { valor: 'brinquedos', label: 'Brinquedos Interativos', icone: '🎾' },
  { valor: 'higiene', label: 'Produtos de Higiene', icone: '🧴' },
];

function getIcone(cat) {
  const m = { racao:'🦴', tosa:'✂️', banho:'🛁', brinquedos:'🎾', higiene:'🧴' };
  return m[cat] || '🐾';
}

function getLabel(cat) {
  const m = { racao:'Ração Premium', tosa:'Tosa Especializada', banho:'Banho Relaxante', brinquedos:'Brinquedos Interativos', higiene:'Produtos de Higiene' };
  return m[cat] || cat;
}

export default function Produtos() {
  const [produtos, setProdutos] = useState([]);
  const [categoriaAtiva, setCategoriaAtiva] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [busca, setBusca] = useState('');

  useEffect(() => {
    setCarregando(true);
    const params = categoriaAtiva ? `?categoria=${categoriaAtiva}` : '';
    api.get(`/produtos${params}`)
      .then(r => setProdutos(r.data))
      .catch(() => {})
      .finally(() => setCarregando(false));
  }, [categoriaAtiva]);

  const produtosFiltrados = produtos.filter(p =>
    p.nome.toLowerCase().includes(busca.toLowerCase()) ||
    (p.descricao || '').toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div className="pagina-produtos">
      {/* HERO */}
      <section className="pagina-hero pagina-hero--produtos">
        <div className="container">
          <span className="badge-verde">🛒 Nosso Catálogo</span>
          <h1 className="pagina-hero__titulo">Produtos & Serviços</h1>
          <p className="pagina-hero__sub">
            Tudo para o bem-estar e felicidade do seu melhor amigo
          </p>
        </div>
      </section>

      <div className="container" style={{paddingTop: 48, paddingBottom: 80}}>
        {/* Busca */}
        <div className="produtos__busca">
          <input
            type="text"
            placeholder="🔍 Buscar produto..."
            value={busca}
            onChange={e => setBusca(e.target.value)}
            className="produtos__input-busca"
          />
        </div>

        {/* Filtro de categorias */}
        <div className="categorias-filtro">
          {CATEGORIAS.map(cat => (
            <button
              key={cat.valor}
              onClick={() => setCategoriaAtiva(cat.valor)}
              className={`categorias-filtro__btn ${categoriaAtiva === cat.valor ? 'categorias-filtro__btn--ativo' : ''}`}
            >
              {cat.icone} {cat.label}
            </button>
          ))}
        </div>

        {/* Grid de produtos */}
        {carregando ? (
          <div className="loading"><div className="spinner"></div> Carregando produtos...</div>
        ) : produtosFiltrados.length === 0 ? (
          <div className="produtos__vazio">
            <span>🔍</span>
            <h3>Nenhum produto encontrado</h3>
            <p>Tente outra categoria ou termo de busca.</p>
          </div>
        ) : (
          <div className="produtos__grid">
            {produtosFiltrados.map(p => (
              <div className="prod-card" key={p.id}>
                <div className="prod-card__img">
                  {p.imagem
                    ? <img src={`http://localhost:5000/uploads/${p.imagem}`} alt={p.nome} />
                    : <div className="prod-card__img-ph">{getIcone(p.categoria)}</div>
                  }
                  {p.destaque && <span className="prod-card__destaque">⭐ Destaque</span>}
                  <span className="prod-card__cat">{getLabel(p.categoria)}</span>
                </div>
                <div className="prod-card__corpo">
                  <h3>{p.nome}</h3>
                  <p>{p.descricao || 'Produto de qualidade para seu pet.'}</p>
                  {p.preco && (
                    <div className="prod-card__preco">
                      R$ {Number(p.preco).toFixed(2).replace('.', ',')}
                    </div>
                  )}
                  <Link to="/contato" className="btn btn-primario prod-card__btn">
                    💬 Solicitar informação
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="produtos__cta">
          <p>Não encontrou o que precisa?</p>
          <Link to="/contato" className="btn btn-primario">
            📞 Entre em contato
          </Link>
        </div>
      </div>
    </div>
  );
}
