// pages/Home.js
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import './Home.css';

const SERVICOS = [
  { icone: '🛁', titulo: 'Banho', descricao: 'Banho completo com produtos premium, hidratação e secagem profissional para deixar seu pet brilhando.' },
  { icone: '✂️', titulo: 'Tosa', descricao: 'Tosa artística e higiênica realizadas por tosadores experientes, respeitando a raça e o conforto do animal.' },
  { icone: '🦴', titulo: 'Ração Premium', descricao: 'Linha completa de rações balanceadas para cães e gatos de todas as idades, raças e necessidades.' },
];

export default function Home() {
  const [produtosDestaque, setProdutosDestaque] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    api.get('/produtos?destaque=true')
      .then(r => setProdutosDestaque(r.data.slice(0, 3)))
      .catch(() => {})
      .finally(() => setCarregando(false));
  }, []);

  return (
    <div className="home">
      {/* ======== HERO ======== */}
      <section className="hero">
        <div className="hero__bg">
          <div className="hero__bolha hero__bolha--1"></div>
          <div className="hero__bolha hero__bolha--2"></div>
          <div className="hero__bolha hero__bolha--3"></div>
        </div>
        <div className="hero__conteudo container">
          <div className="hero__texto">
            <span className="badge-verde">🐾 Petshop Melhor Amigo</span>
            <h1 className="hero__titulo">
              Porque seu pet<br />
              <em>merece o melhor</em>
            </h1>
            <p className="hero__subtitulo">
              Seu animal de estimação é um membro da família. Na Melhor Amigo, oferecemos cuidados com amor, qualidade e profissionalismo que ele merece.
            </p>
            <div className="hero__botoes">
              <Link to="/produtos" className="btn btn-branco">
                🛒 Ver Produtos
              </Link>
              <Link to="/contato" className="btn btn-secundario hero__btn-contato">
                📞 Fale Conosco
              </Link>
            </div>
            <div className="hero__stats">
              <div className="hero__stat">
                <strong>+500</strong>
                <span>Pets atendidos</span>
              </div>
              <div className="hero__stat-divisor"></div>
              <div className="hero__stat">
                <strong>5⭐</strong>
                <span>Avaliação média</span>
              </div>
              <div className="hero__stat-divisor"></div>
              <div className="hero__stat">
                <strong>10+</strong>
                <span>Anos de experiência</span>
              </div>
            </div>
          </div>
          <div className="hero__imagem">
            <div className="hero__img-container">
              <div className="hero__img-placeholder">
                <span>🐕</span>
                <p>Foto do petshop</p>
              </div>
            </div>
          </div>
        </div>
        <div className="hero__onda">
          <svg viewBox="0 0 1440 100" preserveAspectRatio="none">
            <path d="M0,60 C480,100 960,20 1440,60 L1440,100 L0,100 Z" fill="#ffffff"/>
          </svg>
        </div>
      </section>

      {/* ======== SERVIÇOS ======== */}
      <section className="secao secao-servicos">
        <div className="container">
          <div className="secao-header">
            <span className="badge-verde">✨ O que fazemos</span>
            <h2 className="secao-titulo">Nossos Serviços</h2>
            <p className="secao-subtitulo">
              Tudo que seu pet precisa em um só lugar, com profissionais apaixonados e produtos de qualidade.
            </p>
          </div>
          <div className="grid-3">
            {SERVICOS.map((s) => (
              <div className="servico-card" key={s.titulo}>
                <div className="servico-card__icone">{s.icone}</div>
                <h3 className="servico-card__titulo">{s.titulo}</h3>
                <p className="servico-card__desc">{s.descricao}</p>
                <Link to="/produtos" className="servico-card__link">
                  Saiba mais →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======== SOBRE ======== */}
      <section className="secao secao-sobre">
        <div className="container">
          <div className="sobre__grid">
            <div className="sobre__imagem">
              <div className="sobre__img-placeholder">
                <span>🐾</span>
                <p>Nossa equipe</p>
              </div>
              <div className="sobre__badge-flutuante">
                <span>❤️</span>
                <div>
                  <strong>Cuidamos com amor</strong>
                  <p>desde 2014</p>
                </div>
              </div>
            </div>
            <div className="sobre__texto">
              <span className="badge-verde">🏠 Quem somos</span>
              <h2 className="secao-titulo">Seu pet é da família. Trate como tal.</h2>
              <p>
                Na <strong>Melhor Amigo</strong>, acreditamos que animais de estimação são membros plenos da família. Por isso, cada serviço é prestado com a dedicação, o carinho e a atenção que seu pet merece.
              </p>
              <p style={{marginTop: 16}}>
                Contamos com uma equipe de profissionais treinados e apaixonados por animais, instalações modernas e produtos selecionados para garantir o bem-estar e a felicidade do seu companheiro.
              </p>
              <div className="sobre__diferenciais">
                {['Produtos hipoalergênicos', 'Equipe certificada', 'Ambiente climatizado', 'Atendimento personalizado'].map(d => (
                  <span key={d} className="sobre__diferencial">✅ {d}</span>
                ))}
              </div>
              <Link to="/contato" className="btn btn-primario" style={{marginTop: 28}}>
                📞 Entre em contato
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ======== PROMOÇÕES / DESTAQUE ======== */}
      <section className="secao secao-destaques">
        <div className="container">
          <div className="secao-header">
            <span className="badge-verde">🔥 Ofertas especiais</span>
            <h2 className="secao-titulo">Produtos em Destaque</h2>
            <p className="secao-subtitulo">Selecionamos os melhores produtos para o seu pet a preços acessíveis.</p>
          </div>

          {carregando ? (
            <div className="loading"><div className="spinner"></div> Carregando produtos...</div>
          ) : produtosDestaque.length > 0 ? (
            <div className="grid-3">
              {produtosDestaque.map(p => (
                <div className="produto-card" key={p.id}>
                  <div className="produto-card__img">
                    {p.imagem
                      ? <img src={`http://localhost:5000/uploads/${p.imagem}`} alt={p.nome} />
                      : <div className="produto-card__img-placeholder">{getCatIcone(p.categoria)}</div>
                    }
                    <span className="produto-card__badge">{getCatLabel(p.categoria)}</span>
                  </div>
                  <div className="produto-card__corpo">
                    <h3>{p.nome}</h3>
                    <p>{p.descricao}</p>
                    {p.preco && <strong className="produto-card__preco">R$ {Number(p.preco).toFixed(2).replace('.', ',')}</strong>}
                    <Link to="/contato" className="btn btn-primario" style={{width:'100%', justifyContent:'center', marginTop:12}}>
                      Solicitar informação
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="home__sem-produtos">
              <p>Cadastre produtos no CRM para exibí-los aqui.</p>
            </div>
          )}

          <div style={{textAlign:'center', marginTop:40}}>
            <Link to="/produtos" className="btn btn-secundario">
              Ver todos os produtos →
            </Link>
          </div>
        </div>
      </section>

      {/* ======== CTA FINAL ======== */}
      <section className="secao-cta">
        <div className="container">
          <div className="cta__caixa">
            <span style={{fontSize:'3rem'}}>🐾</span>
            <h2>Agende agora o banho do seu pet!</h2>
            <p>Entre em contato e garanta um dia especial para seu melhor amigo.</p>
            <Link to="/contato" className="btn btn-branco">
              📅 Agendar serviço
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function getCatIcone(cat) {
  const m = { racao:'🦴', tosa:'✂️', banho:'🛁', brinquedos:'🎾', higiene:'🧴' };
  return m[cat] || '🐾';
}
function getCatLabel(cat) {
  const m = { racao:'Ração', tosa:'Tosa', banho:'Banho', brinquedos:'Brinquedos', higiene:'Higiene' };
  return m[cat] || cat;
}
