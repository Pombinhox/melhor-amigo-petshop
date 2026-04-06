// routes/contatos.js - Rotas de contatos
const express = require('express');
const router = express.Router();
const db = require('../config/database');
const auth = require('../middleware/auth');

// POST /api/contato - Enviar mensagem (público)
router.post('/', async (req, res) => {
  const { nome, email, telefone, mensagem, newsletter } = req.body;

  if (!nome || !email || !mensagem) {
    return res.status(400).json({ erro: 'Nome, email e mensagem são obrigatórios.' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ erro: 'Email inválido.' });
  }

  try {
    const [result] = await db.execute(
      'INSERT INTO contatos (nome, email, telefone, mensagem, newsletter) VALUES (?, ?, ?, ?, ?)',
      [nome, email, telefone || null, mensagem, newsletter ? 1 : 0]
    );

    res.status(201).json({
      mensagem: 'Mensagem enviada com sucesso! Em breve entraremos em contato.',
      id: result.insertId,
    });
  } catch (err) {
    console.error('Erro ao salvar contato:', err);
    res.status(500).json({ erro: 'Erro ao enviar mensagem. Tente novamente.' });
  }
});

// GET /api/contato - Listar todos os contatos (CRM - protegido)
router.get('/', auth, async (req, res) => {
  try {
    const { pagina = 1, limite = 20, lido } = req.query;
    const offset = (pagina - 1) * limite;

    let query = 'SELECT * FROM contatos';
    const params = [];

    if (lido !== undefined) {
      query += ' WHERE lido = ?';
      params.push(lido === 'true' ? 1 : 0);
    }

    query += ' ORDER BY criado_em DESC LIMIT ? OFFSET ?';
    params.push(Number(limite), Number(offset));

    const [contatos] = await db.execute(query, params);
    const [[{ total }]] = await db.execute('SELECT COUNT(*) as total FROM contatos');

    res.json({ contatos, total, pagina: Number(pagina), limite: Number(limite) });
  } catch (err) {
    console.error('Erro ao listar contatos:', err);
    res.status(500).json({ erro: 'Erro interno do servidor.' });
  }
});

// PUT /api/contato/:id/lido - Marcar como lido (CRM - protegido)
router.put('/:id/lido', auth, async (req, res) => {
  const { id } = req.params;
  try {
    await db.execute('UPDATE contatos SET lido = TRUE WHERE id = ?', [id]);
    res.json({ mensagem: 'Contato marcado como lido.' });
  } catch (err) {
    res.status(500).json({ erro: 'Erro interno do servidor.' });
  }
});

// DELETE /api/contato/:id - Excluir contato (CRM - protegido)
router.delete('/:id', auth, async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await db.execute('DELETE FROM contatos WHERE id = ?', [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ erro: 'Contato não encontrado.' });
    }
    res.json({ mensagem: 'Contato excluído com sucesso.' });
  } catch (err) {
    res.status(500).json({ erro: 'Erro interno do servidor.' });
  }
});

module.exports = router;
