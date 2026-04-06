// pages/crm/Galeria.js
import React, { useEffect, useState, useRef } from 'react';
import api from '../../services/api';
import CRMLayout from './CRMLayout';
import './CRMGaleria.css';

export default function CRMGaleria() {
  const [imagens, setImagens] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [msg, setMsg] = useState(null);
  const [editando, setEditando] = useState(null); // { id, legenda }
  const inputRef = useRef();

  function carregar() {
    setCarregando(true);
    api.get('/galeria').then(r => setImagens(r.data)).catch(() => {}).finally(() => setCarregando(false));
  }

  useEffect(() => { carregar(); }, []);

  async function handleUpload(e) {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    setUploading(true);
    setMsg(null);
    try {
      for (const file of files) {
        const fd = new FormData();
        fd.append('imagem', file);
        fd.append('legenda', '');
        await api.post('/galeria', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      }
      setMsg({ tipo: 'sucesso', texto: `${files.length} foto(s) adicionada(s) com sucesso!` });
      carregar();
    } catch (err) {
      setMsg({ tipo: 'erro', texto: err.response?.data?.erro || 'Erro ao fazer upload.' });
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  }

  async function excluir(id) {
    if (!window.confirm('Remover esta foto da galeria?')) return;
    try {
      await api.delete(`/galeria/${id}`);
      setImagens(imgs => imgs.filter(i => i.id !== id));
      setMsg({ tipo: 'sucesso', texto: 'Foto removida com sucesso.' });
    } catch {
      setMsg({ tipo: 'erro', texto: 'Erro ao remover foto.' });
    }
  }

  async function salvarLegenda(id, legenda) {
    await api.put(`/galeria/${id}`, { legenda });
    setImagens(imgs => imgs.map(i => i.id === id ? { ...i, legenda } : i));
    setEditando(null);
    setMsg({ tipo: 'sucesso', texto: 'Legenda atualizada!' });
  }

  return (
    <CRMLayout titulo="Gestão de Galeria">
      <div>
        {msg && (
          <div className={`alerta alerta-${msg.tipo === 'sucesso' ? 'sucesso' : 'erro'}`} style={{marginBottom:20}}>
            {msg.tipo === 'sucesso' ? '✅' : '❌'} {msg.texto}
          </div>
        )}

        {/* Upload */}
        <div className="crm__card galeria-upload">
          <div className="galeria-upload__area" onClick={() => inputRef.current?.click()}>
            <span>📷</span>
            <h3>Adicionar Fotos</h3>
            <p>Clique para selecionar ou arraste imagens aqui</p>
            <small>JPG, PNG, GIF, WebP — máx. 8MB por imagem</small>
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleUpload}
              style={{ display: 'none' }}
            />
            {uploading && <div style={{marginTop:12}}><div className="spinner" style={{margin:'0 auto'}}></div></div>}
          </div>
        </div>

        {/* Grid de imagens */}
        <div className="crm__card">
          <h3 className="crm__card-titulo">📸 Fotos da Galeria ({imagens.length})</h3>

          {carregando ? (
            <div className="loading"><div className="spinner"></div> Carregando...</div>
          ) : imagens.length === 0 ? (
            <div style={{textAlign:'center', padding:'60px 20px', color:'var(--cinza)'}}>
              <span style={{fontSize:'3rem', display:'block', marginBottom:12}}>🖼️</span>
              Nenhuma foto na galeria. Adicione a primeira!
            </div>
          ) : (
            <div className="galeria-grid-crm">
              {imagens.map(img => (
                <div key={img.id} className="galeria-crm-item">
                  <div className="galeria-crm-item__img">
                    <img src={`http://localhost:5000/uploads/${img.imagem}`} alt={img.legenda || 'Foto'} />
                    <div className="galeria-crm-item__acoes">
                      <button
                        className="crm__btn crm__btn--editar"
                        onClick={() => setEditando({ id: img.id, legenda: img.legenda || '' })}
                      >
                        ✏️
                      </button>
                      <button className="crm__btn crm__btn--excluir" onClick={() => excluir(img.id)}>
                        🗑️
                      </button>
                    </div>
                  </div>

                  {editando?.id === img.id ? (
                    <div className="galeria-crm-item__legenda-edit">
                      <input
                        value={editando.legenda}
                        onChange={e => setEditando(ed => ({ ...ed, legenda: e.target.value }))}
                        placeholder="Legenda da foto..."
                        autoFocus
                        onKeyDown={e => {
                          if (e.key === 'Enter') salvarLegenda(img.id, editando.legenda);
                          if (e.key === 'Escape') setEditando(null);
                        }}
                      />
                      <div style={{display:'flex', gap:6, marginTop:6}}>
                        <button className="crm__btn crm__btn--salvar" style={{flex:1, padding:'6px'}} onClick={() => salvarLegenda(img.id, editando.legenda)}>✓</button>
                        <button className="crm__btn crm__btn--cancelar" style={{flex:1, padding:'6px'}} onClick={() => setEditando(null)}>✕</button>
                      </div>
                    </div>
                  ) : (
                    <p className="galeria-crm-item__legenda" onClick={() => setEditando({ id: img.id, legenda: img.legenda || '' })}>
                      {img.legenda || <em>Clique para adicionar legenda</em>}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </CRMLayout>
  );
}
