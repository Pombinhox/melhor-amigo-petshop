// server.js - Servidor principal da API
const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Cria diretório de uploads se não existir
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

// ========================
// Middlewares globais
// ========================
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir arquivos de upload estaticamente
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ========================
// Rotas da API
// ========================
const authRoutes = require('./routes/auth');
const contatosRoutes = require('./routes/contatos');
const produtosRoutes = require('./routes/produtos');
const galeriaRoutes = require('./routes/galeria');

app.use('/api/auth', authRoutes);
app.use('/api/login', authRoutes);    // Alias para compatibilidade
app.use('/api/contato', contatosRoutes);
app.use('/api/produtos', produtosRoutes);
app.use('/api/galeria', galeriaRoutes);

// Rota de saúde da API
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    servico: 'Petshop Melhor Amigo API',
    versao: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

// Tratamento de erros do Multer e genéricos
app.use((err, req, res, next) => {
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ erro: 'Arquivo muito grande. Tamanho máximo: 5MB.' });
  }
  console.error('Erro não tratado:', err);
  res.status(500).json({ erro: err.message || 'Erro interno do servidor.' });
});

// Rota 404
app.use((req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada.' });
});

// ========================
// Inicia o servidor
// ========================
app.listen(PORT, () => {
  console.log('');
  console.log('🐾 ================================================');
  console.log('🐾  Petshop Melhor Amigo - API REST');
  console.log('🐾 ================================================');
  console.log(`✅ Servidor rodando em: http://localhost:${PORT}`);
  console.log(`📦 API disponível em:   http://localhost:${PORT}/api`);
  console.log(`🔒 CRM:                 http://localhost:3000/crm`);
  console.log('🐾 ================================================');
  console.log('');
});

module.exports = app;
