#!/bin/bash
# ============================================================
# Script de inicialização rápida — Petshop Melhor Amigo
# ============================================================
# Execute na raiz do projeto: bash iniciar.sh

echo ""
echo "🐾 =================================================="
echo "🐾  Petshop Melhor Amigo — Iniciando Sistema"
echo "🐾 =================================================="
echo ""

# Verifica se node está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não encontrado. Instale em: https://nodejs.org"
    exit 1
fi

echo "✅ Node.js: $(node -v)"
echo ""

# Backend
echo "📦 Instalando dependências do Backend..."
cd backend
if [ ! -f .env ]; then
    cp .env.example .env
    echo "⚠️  Arquivo .env criado. Configure suas credenciais MySQL em backend/.env"
fi
npm install --silent
echo "✅ Backend pronto!"
echo ""

# Frontend
echo "📦 Instalando dependências do Frontend..."
cd ../frontend
npm install --silent
echo "✅ Frontend pronto!"
echo ""

echo "🐾 =================================================="
echo "✅ Instalação concluída!"
echo ""
echo "Para iniciar o sistema, abra 2 terminais:"
echo ""
echo "  Terminal 1 (Backend):"
echo "  cd backend && npm start"
echo ""
echo "  Terminal 2 (Frontend):"
echo "  cd frontend && npm start"
echo ""
echo "🌐 Site:  http://localhost:3000"
echo "🔐 CRM:   http://localhost:3000/crm/login"
echo "📡 API:   http://localhost:5000/api"
echo ""
echo "🔑 Login CRM:"
echo "   Email: admin@melhoramigo.com"
echo "   Senha: admin123"
echo "🐾 =================================================="
