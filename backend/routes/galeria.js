// routes/galeria.js - Rotas da galeria
const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const db = require('../config/database');
const auth = require('../middleware/auth');

// Configuração do Multer para galeria
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, '..', 'uploads', 'galeria');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `galeria_${Date.now()}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 8 * 1024 * 1024 }, // 8MB
  fileFilter: (req, file, cb) => {
    const tipos = /jpeg|jpg|png|gif|webp/;
    const valido = tipos.test(path.extname(file.originalname).toLowerCase()) && tipos.test(file.mimetype);
    if (valido) cb(null, true);
    else cb(new Error('Apenas imagens são permitidas.'));
  },
});

// GET /api/galeria - Listar imagens (público)
router.get('/', async (req, res) => {
  try {
    const [imagens] = await db.execute(
      'SELECT * FROM galeria WHERE ativo = TRUE ORDER BY ordem ASC, criado_em DESC'
    );
    res.json(imagens);
  } catch (err) {
    console.error('Erro ao listar galeria:', err);
    res.status(500).json({ erro: 'Erro interno do servidor.' });
  }
});

// POST /api/galeria - Adicionar imagem (CRM - protegido)
router.post('/', auth, upload.single('imagem'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ erro: 'Imagem é obrigatória.' });
  }

  const { legenda, ordem } = req.body;

  try {
    const imagemPath = `galeria/${req.file.filename}`;
    const [result] = await db.execute(
      'INSERT INTO galeria (imagem, legenda, ordem) VALUES (?, ?, ?)',
      [imagemPath, legenda || null, ordem || 0]
    );

    const [nova] = await db.execute('SELECT * FROM galeria WHERE id = ?', [result.insertId]);
    res.status(201).json(nova[0]);
  } catch (err) {
    console.error('Erro ao adicionar imagem:', err);
    res.status(500).json({ erro: 'Erro interno do servidor.' });
  }
});

// PUT /api/galeria/:id - Editar legenda/ordem (CRM - protegido)
router.put('/:id', auth, async (req, res) => {
  const { id } = req.params;
  const { legenda, ordem } = req.body;

  try {
    await db.execute(
      'UPDATE galeria SET legenda = ?, ordem = ? WHERE id = ?',
      [legenda || null, ordem || 0, id]
    );
    res.json({ mensagem: 'Imagem atualizada.' });
  } catch (err) {
    res.status(500).json({ erro: 'Erro interno do servidor.' });
  }
});

// DELETE /api/galeria/:id - Remover imagem (CRM - protegido)
router.delete('/:id', auth, async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await db.execute('SELECT imagem FROM galeria WHERE id = ?', [id]);
    if (rows.length === 0) return res.status(404).json({ erro: 'Imagem não encontrada.' });

    // Remove arquivo do disco
    const imgPath = path.join(__dirname, '..', 'uploads', rows[0].imagem);
    if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);

    await db.execute('DELETE FROM galeria WHERE id = ?', [id]);
    res.json({ mensagem: 'Imagem removida com sucesso.' });
  } catch (err) {
    res.status(500).json({ erro: 'Erro interno do servidor.' });
  }
});

module.exports = router;
