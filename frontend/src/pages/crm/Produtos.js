// pages/crm/Produtos.js
import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import CRMLayout from './CRMLayout';
import './CRMProdutos.css';

const CATS = [
  { valor: 'racao', label: 'Ração Premium' },
  { valor: 'tosa', label: 'Tosa Especializada' },
  { valor: 'banho', label: 'Banho Relaxante' },
  { valor: 'brinquedos', label: 'Brinquedos Interativos' },
  { valor: 'higiene', label: 'Produtos de Higiene' },
];

const FORM_VAZIO = { nome: '', descricao: '', categoria: 'racao', preco: '', destaque: false, imagem: null };

export default function CRMProdutos() {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [modalAberto, setModalAberto] = useState(false);
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState(FORM_VAZIO);
  const [preview, setPreview] = useState(null);
  const [salvando, setSalvando] = useState(false);
  const [msg, setMsg] = useState(null);

  function carregar() {
    setCarregando(true);
    api.get('/produtos').then(r => setProdutos(r.data)).catch(() => {}).finally(() => setCarregando(false));
  }

  useEffect(() => { carregar(); }, []);

  function abrirNovo() {
    setEditando(null);
    setForm(FORM_VAZIO);
    setPreview(null);
    setModalAberto(true);
  }

  function abrirEditar(p) {
    setEditando(p);
    setForm({ nome: p.nome, descricao: p.descricao || '', categoria: p.categoria, preco: p.preco || '', destaque: !!p.destaque, imagem: null });
    setPreview(p.imagem ? `http://localhost:5000/uploads/${p.imagem}` : null);
    setModalAberto(true);
  }

  function handleImagem(e) {
    const file = e.target.files[0];
    if (!file) return;
    setForm(f => ({ ...f, imagem: file }));
    setPreview(URL.createObjectURL(file));
  }

  async function handleSalvar(e) {
    e.preventDefault();
    setSalvando(true);
    setMsg(null);
    try {
      const fd = new FormData();
      fd.append('nome', form.nome);
      fd.append('descricao', form.descricao);
      fd.append('categoria', form.categoria);
      fd.append('preco', form.preco);
      fd.append('destaque', form.destaque);
      if (form.imagem) fd.append('imagem', form.imagem);

      if (editando) {
        await api.put(`/produtos/${editando.id}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
        setMsg({ tipo: 'sucesso', texto: 'Produto atualizado!' });
      } else {
        await api.post('/produtos', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
        setMsg({ tipo: 'sucesso', texto: 'Produto cadastrado!' });
      }
      carregar();
      setModalAberto(false);
    } catch (err) {
      setMsg({ tipo: 'erro', texto: err.response?.data?.erro || 'Erro ao salvar.' });
    } finally {
      setSalvando(false);
    }
  }

  async function excluir(id) {
    if (!window.confirm('Excluir este produto?')) return;
    await api.delete(`/produtos/${id}`);
    setProdutos(ps => ps.filter(p => p.id !== id));
  }

  return (
    <CRMLayout titulo="Gestão de Produtos">
      <div>
        {msg && <div className={`alerta alerta-${msg.tipo === 'sucesso' ? 'sucesso' : 'erro'}`}>{msg.texto}</div>}

        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20}}>
          <p style={{color:'var(--cinza)'}}>{produtos.length} produto(s) cadastrado(s)</p>
          <button className="btn btn-primario" onClick={abrirNovo}>➕ Novo Produto</button>
        </div>

        <div className="crm__card">
          {carregando ? (
            <div className="loading"><div className="spinner"></div></div>
          ) : produtos.length === 0 ? (
            <div style={{textAlign:'center', padding:'60px 20px', color:'var(--cinza)'}}>
              <span style={{fontSize:'3rem', display:'block', marginBottom:12}}>🛒</span>
              Nenhum produto cadastrado ainda.
            </div>
          ) : (
            <table className="crm__tabela">
              <thead>
                <tr>
                  <th>Produto</th>
                  <th>Categoria</th>
                  <th>Preço</th>
                  <th>Destaque</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {produtos.map(p => (
                  <tr key={p.id}>
                    <td>
                      <div style={{display:'flex', alignItems:'center', gap:12}}>
                        {p.imagem
                          ? <img src={`http://localhost:5000/uploads/${p.imagem}`} alt={p.nome} style={{width:48, height:48, borderRadius:8, objectFit:'cover'}} />
                          : <div style={{width:48, height:48, background:'var(--verde-suave)', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.4rem'}}>🐾</div>
                        }
                        <div>
                          <strong style={{display:'block'}}>{p.nome}</strong>
                          <span style={{fontSize:'0.8rem', color:'var(--cinza)'}}>{(p.descricao || '').slice(0, 40)}...</span>
                        </div>
                      </div>
                    </td>
                    <td>{CATS.find(c => c.valor === p.categoria)?.label || p.categoria}</td>
                    <td>{p.preco ? `R$ ${Number(p.preco).toFixed(2).replace('.', ',')}` : '—'}</td>
                    <td>
                      <span className={`crm__badge ${p.destaque ? 'crm__badge--ativo' : 'crm__badge--inativo'}`}>
                        {p.destaque ? '⭐ Sim' : '—'}
                      </span>
                    </td>
                    <td>
                      <div className="crm__acoes">
                        <button className="crm__btn crm__btn--editar" onClick={() => abrirEditar(p)}>✏️ Editar</button>
                        <button className="crm__btn crm__btn--excluir" onClick={() => excluir(p.id)}>🗑️</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Modal de cadastro/edição */}
        {modalAberto && (
          <div className="crm-modal" onClick={e => e.target === e.currentTarget && setModalAberto(false)}>
            <div className="crm-modal__caixa">
              <div className="crm-modal__header">
                <h3>{editando ? '✏️ Editar Produto' : '➕ Novo Produto'}</h3>
                <button onClick={() => setModalAberto(false)}>✕</button>
              </div>
              <form onSubmit={handleSalvar} className="crm-modal__form">
                <div className="form-grid-2">
                  <div className="form-grupo">
                    <label>Nome *</label>
                    <input value={form.nome} onChange={e => setForm(f => ({...f, nome: e.target.value}))} required placeholder="Nome do produto" />
                  </div>
                  <div className="form-grupo">
                    <label>Categoria *</label>
                    <select value={form.categoria} onChange={e => setForm(f => ({...f, categoria: e.target.value}))}>
                      {CATS.map(c => <option key={c.valor} value={c.valor}>{c.label}</option>)}
                    </select>
                  </div>
                </div>
                <div className="form-grupo">
                  <label>Descrição</label>
                  <textarea value={form.descricao} onChange={e => setForm(f => ({...f, descricao: e.target.value}))} rows={3} placeholder="Descrição do produto..." />
                </div>
                <div className="form-grid-2">
                  <div className="form-grupo">
                    <label>Preço (R$)</label>
                    <input type="number" step="0.01" min="0" value={form.preco} onChange={e => setForm(f => ({...f, preco: e.target.value}))} placeholder="0,00" />
                  </div>
                  <div className="form-grupo" style={{display:'flex', alignItems:'center', gap:12, paddingTop:32}}>
                    <input type="checkbox" id="destaque" checked={form.destaque} onChange={e => setForm(f => ({...f, destaque: e.target.checked}))} style={{width:20, height:20, accentColor:'var(--verde)'}} />
                    <label htmlFor="destaque" style={{margin:0, fontWeight:700}}>⭐ Produto em destaque</label>
                  </div>
                </div>
                <div className="form-grupo">
                  <label>Imagem do Produto</label>
                  <div className="produto-upload">
                    {preview && <img src={preview} alt="Preview" className="produto-upload__preview" />}
                    <label className="produto-upload__btn">
                      📷 {preview ? 'Trocar imagem' : 'Selecionar imagem'}
                      <input type="file" accept="image/*" onChange={handleImagem} style={{display:'none'}} />
                    </label>
                  </div>
                </div>
                <div style={{display:'flex', gap:12, justifyContent:'flex-end', marginTop:8}}>
                  <button type="button" className="crm__btn crm__btn--cancelar" onClick={() => setModalAberto(false)}>Cancelar</button>
                  <button type="submit" className="crm__btn crm__btn--salvar" disabled={salvando}>
                    {salvando ? 'Salvando...' : editando ? '✓ Atualizar' : '✓ Cadastrar'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </CRMLayout>
  );
}
