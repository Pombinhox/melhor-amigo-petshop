// pages/Galeria.js
import React, { useEffect, useState } from 'react';
import api from '../services/api';
import './Galeria.css';

export default function Galeria() {
  const [imagens, setImagens] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [modal, setModal] = useState(null); // imagem selecionada

  useEffect(() => {
    api.get('/galeria')
      .then(r => setImagens(r.data))
      .catch(() => {})
      .finally(() => setCarregando(false));
  }, []);

  // Fecha modal com ESC
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') setModal(null); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const navModal = (dir) => {
    if (!modal) return;
    const idx = imagens.findIndex(i => i.id === modal.id);
    const novoIdx = idx + dir;
    if (novoIdx >= 0 && novoIdx < imagens.length) setModal(imagens[novoIdx]);
  };

  return (
    <div className="pagina-galeria">
      {/* HERO */}
      <section className="pagina-hero pagina-hero--galeria">
        <div className="container">
          <span className="badge-verde">📸 Nossos Pets</span>
          <h1 className="pagina-hero__titulo">Galeria de Fotos</h1>
          <p className="pagina-hero__sub">
            Veja os pets felizes que passaram pela Melhor Amigo
          </p>
        </div>
      </section>

      <div className="container" style={{paddingTop: 60, paddingBottom: 80}}>
        {carregando ? (
          <div className="loading"><div className="spinner"></div> Carregando galeria...</div>
        ) : imagens.length === 0 ? (
          <div className="galeria__vazio">
            <span>📷</span>
            <h3>Galeria em breve!</h3>
            <p>As fotos dos nossos pets atendidos aparecerão aqui. Volte em breve!</p>
          </div>
        ) : (
          <div className="galeria__grid">
            {imagens.map((img, i) => (
              <div
                key={img.id}
                className={`galeria__item galeria__item--${(i % 5) + 1}`}
                onClick={() => setModal(img)}
              >
                <img
                  src={`http://localhost:5000/uploads/${img.imagem}`}
                  alt={img.legenda || `Foto ${i + 1}`}
                  loading="lazy"
                />
                <div className="galeria__overlay">
                  <span className="galeria__zoom">🔍</span>
                  {img.legenda && <p>{img.legenda}</p>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* MODAL */}
      {modal && (
        <div className="galeria__modal" onClick={(e) => e.target === e.currentTarget && setModal(null)}>
          <button className="galeria__modal-fechar" onClick={() => setModal(null)}>✕</button>

          <button className="galeria__modal-nav galeria__modal-nav--prev" onClick={() => navModal(-1)}>
            ‹
          </button>

          <div className="galeria__modal-conteudo">
            <img
              src={`http://localhost:5000/uploads/${modal.imagem}`}
              alt={modal.legenda || 'Foto'}
            />
            {modal.legenda && <p className="galeria__modal-legenda">{modal.legenda}</p>}
          </div>

          <button className="galeria__modal-nav galeria__modal-nav--next" onClick={() => navModal(1)}>
            ›
          </button>
        </div>
      )}
    </div>
  );
}
