// routes/produtos.js - Rotas de produtos
const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const db = require('../config/database');
const auth = require('../middleware/auth');

// Configuração do Multer para upload de imagens
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, '..', 'uploads', 'produtos');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const nome = `produto_${Date.now()}${ext}`;
    cb(null, nome);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const tipos = /jpeg|jpg|png|gif|webp/;
    const valido = tipos.test(path.extname(file.originalname).toLowerCase()) && tipos.test(file.mimetype);
    if (valido) cb(null, true);
    else cb(new Error('Apenas imagens são permitidas (jpeg, jpg, png, gif, webp).'));
  },
});

// GET /api/produtos - Listar produtos (público)
router.get('/', async (req, res) => {
  try {
    const { categoria, destaque } = req.query;
    let query = 'SELECT * FROM produtos WHERE ativo = TRUE';
    const params = [];

    if (categoria) { query += ' AND categoria = ?'; params.push(categoria); }
    if (destaque === 'true') { query += ' AND destaque = TRUE'; }

    query += ' ORDER BY destaque DESC, criado_em DESC';

    const [produtos] = await db.execute(query, params);
    res.json(produtos);
  } catch (err) {
    console.error('Erro ao listar produtos:', err);
    res.status(500).json({ erro: 'Erro interno do servidor.' });
  }
});

// GET /api/produtos/:id - Buscar produto por ID (público)
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM produtos WHERE id = ? AND ativo = TRUE', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ erro: 'Produto não encontrado.' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ erro: 'Erro interno do servidor.' });
  }
});

// POST /api/produtos - Criar produto (CRM - protegido)
router.post('/', auth, upload.single('imagem'), async (req, res) => {
  const { nome, descricao, categoria, preco, destaque } = req.body;

  if (!nome || !categoria) {
    return res.status(400).json({ erro: 'Nome e categoria são obrigatórios.' });
  }

  const categoriasValidas = ['racao', 'tosa', 'banho', 'brinquedos', 'higiene'];
  if (!categoriasValidas.includes(categoria)) {
    return res.status(400).json({ erro: 'Categoria inválida.' });
  }

  try {
    const imagem = req.file ? `produtos/${req.file.filename}` : null;

    const [result] = await db.execute(
      'INSERT INTO produtos (nome, descricao, categoria, preco, imagem, destaque) VALUES (?, ?, ?, ?, ?, ?)',
      [nome, descricao || null, categoria, preco || null, imagem, destaque === 'true' ? 1 : 0]
    );

    const [novo] = await db.execute('SELECT * FROM produtos WHERE id = ?', [result.insertId]);
    res.status(201).json(novo[0]);
  } catch (err) {
    console.error('Erro ao criar produto:', err);
    res.status(500).json({ erro: 'Erro interno do servidor.' });
  }
});

// PUT /api/produtos/:id - Editar produto (CRM - protegido)
router.put('/:id', auth, upload.single('imagem'), async (req, res) => {
  const { id } = req.params;
  const { nome, descricao, categoria, preco, destaque, ativo } = req.body;

  try {
    const [rows] = await db.execute('SELECT * FROM produtos WHERE id = ?', [id]);
    if (rows.length === 0) return res.status(404).json({ erro: 'Produto não encontrado.' });

    const produto = rows[0];
    let imagemPath = produto.imagem;

    if (req.file) {
      // Remove imagem antiga se existir
      if (produto.imagem) {
        const oldPath = path.join(__dirname, '..', 'uploads', produto.imagem);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
      imagemPath = `produtos/${req.file.filename}`;
    }

    await db.execute(
      `UPDATE produtos SET 
        nome = ?, descricao = ?, categoria = ?, preco = ?, 
        imagem = ?, destaque = ?, ativo = ?
       WHERE id = ?`,
      [
        nome || produto.nome,
        descricao !== undefined ? descricao : produto.descricao,
        categoria || produto.categoria,
        preco !== undefined ? preco : produto.preco,
        imagemPath,
        destaque !== undefined ? (destaque === 'true' ? 1 : 0) : produto.destaque,
        ativo !== undefined ? (ativo === 'true' ? 1 : 0) : produto.ativo,
        id,
      ]
    );

    const [atualizado] = await db.execute('SELECT * FROM produtos WHERE id = ?', [id]);
    res.json(atualizado[0]);
  } catch (err) {
    console.error('Erro ao editar produto:', err);
    res.status(500).json({ erro: 'Erro interno do servidor.' });
  }
});

// DELETE /api/produtos/:id - Excluir produto (CRM - protegido)
router.delete('/:id', auth, async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await db.execute('SELECT imagem FROM produtos WHERE id = ?', [id]);
    if (rows.length === 0) return res.status(404).json({ erro: 'Produto não encontrado.' });

    // Remove imagem do disco
    if (rows[0].imagem) {
      const imgPath = path.join(__dirname, '..', 'uploads', rows[0].imagem);
      if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
    }

    await db.execute('DELETE FROM produtos WHERE id = ?', [id]);
    res.json({ mensagem: 'Produto excluído com sucesso.' });
  } catch (err) {
    res.status(500).json({ erro: 'Erro interno do servidor.' });
  }
});

module.exports = router;
