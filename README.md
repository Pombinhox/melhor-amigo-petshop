# 🐾 Petshop Melhor Amigo — Sistema Web Completo

Sistema web completo com hotsite institucional e CRM (painel administrativo) para o Petshop **Melhor Amigo**.

---

## 📁 Estrutura do Projeto

```
melhor-amigo/
├── frontend/          → React (hotsite + CRM)
├── backend/           → Node.js + Express (API REST)
└── database/          → Scripts SQL (MySQL)
```

---

## ⚙️ Pré-requisitos

Antes de começar, instale:

- [Node.js](https://nodejs.org/) v18 ou superior
- [MySQL](https://dev.mysql.com/downloads/mysql/) 8.0 ou superior
- npm (já vem com o Node.js)

---

## 🗄️ 1. Configurar o Banco de Dados

1. Abra o MySQL Workbench ou terminal MySQL
2. Execute o script de criação:

```sql
source /caminho/para/melhor-amigo/database/schema.sql
```

Ou copie e cole o conteúdo de `database/schema.sql` no MySQL Workbench.

Isso criará:
- Banco `melhor_amigo`
- Tabelas: `usuarios`, `contatos`, `produtos`, `galeria`
- Dados de exemplo (15 produtos, 6 fotos de galeria, 1 admin)

---

## 🔧 2. Configurar o Backend

```bash
# Entrar na pasta do backend
cd backend

# Instalar dependências
npm install

# Copiar arquivo de configuração
cp .env.example .env
```

Abra o arquivo `.env` e configure suas credenciais MySQL:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=SUA_SENHA_AQUI
DB_NAME=melhor_amigo
JWT_SECRET=melhor_amigo_jwt_secret_2024
```

### Iniciar o servidor backend:

```bash
# Modo produção
npm start

# Modo desenvolvimento (com auto-reload)
npm run dev
```

✅ API rodando em: `http://localhost:5000`

---

## 💻 3. Configurar o Frontend

```bash
# Entrar na pasta do frontend
cd frontend

# Instalar dependências
npm install

# Iniciar o servidor de desenvolvimento
npm start
```

✅ Site rodando em: `http://localhost:3000`

---

## 🔐 Credenciais de Acesso ao CRM

Acesse: `http://localhost:3000/crm/login`

| Campo | Valor |
|-------|-------|
| Email | admin@melhoramigo.com |
| Senha | admin123 |

> ⚠️ **IMPORTANTE:** Troque a senha padrão após o primeiro acesso em produção!

---

## 🌐 Páginas do Sistema

### Site Público
| URL | Descrição |
|-----|-----------|
| `/` | Página inicial com serviços e destaques |
| `/produtos` | Catálogo de produtos com filtros |
| `/galeria` | Galeria de fotos com modal |
| `/contato` | Formulário de contato |

### Painel Administrativo (CRM)
| URL | Descrição |
|-----|-----------|
| `/crm/login` | Login do administrador |
| `/crm` | Dashboard com estatísticas |
| `/crm/contatos` | Gerenciar mensagens recebidas |
| `/crm/produtos` | CRUD completo de produtos |
| `/crm/galeria` | Upload e gerenciamento de fotos |

---

## 📡 Endpoints da API

### Autenticação
| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/api/auth/login` | Login do administrador |

### Contatos
| Método | Rota | Auth | Descrição |
|--------|------|------|-----------|
| POST | `/api/contato` | ❌ | Enviar mensagem (formulário público) |
| GET | `/api/contato` | ✅ | Listar contatos (CRM) |
| PUT | `/api/contato/:id/lido` | ✅ | Marcar como lido |
| DELETE | `/api/contato/:id` | ✅ | Excluir mensagem |

### Produtos
| Método | Rota | Auth | Descrição |
|--------|------|------|-----------|
| GET | `/api/produtos` | ❌ | Listar produtos (público) |
| GET | `/api/produtos/:id` | ❌ | Buscar produto por ID |
| POST | `/api/produtos` | ✅ | Criar produto (com upload de imagem) |
| PUT | `/api/produtos/:id` | ✅ | Editar produto |
| DELETE | `/api/produtos/:id` | ✅ | Excluir produto |

### Galeria
| Método | Rota | Auth | Descrição |
|--------|------|------|-----------|
| GET | `/api/galeria` | ❌ | Listar fotos (público) |
| POST | `/api/galeria` | ✅ | Adicionar foto (upload) |
| PUT | `/api/galeria/:id` | ✅ | Editar legenda |
| DELETE | `/api/galeria/:id` | ✅ | Remover foto |

---

## 🛠️ Tecnologias Utilizadas

| Camada | Tecnologia |
|--------|-----------|
| Frontend | React 18 + React Router v6 |
| Estilização | CSS puro com variáveis (design system) |
| HTTP Client | Axios |
| Backend | Node.js + Express 4 |
| Banco de Dados | MySQL 8 (via mysql2) |
| Autenticação | JWT (jsonwebtoken) |
| Criptografia | bcryptjs |
| Upload de arquivos | Multer |

---

## 📂 Estrutura de Diretórios Detalhada

```
frontend/src/
├── App.js                    → Roteamento principal
├── index.js                  → Entry point
├── index.css                 → Estilos globais e design system
├── contexts/
│   └── AuthContext.js        → Gerenciamento de autenticação
├── services/
│   └── api.js                → Cliente HTTP (Axios)
├── components/
│   ├── Navbar.js / .css      → Barra de navegação responsiva
│   └── Footer.js / .css      → Rodapé completo
└── pages/
    ├── Home.js / .css        → Página inicial
    ├── Produtos.js / .css    → Catálogo de produtos
    ├── Galeria.js / .css     → Galeria com modal
    ├── Contato.js / .css     → Formulário de contato
    └── crm/
        ├── CRMLayout.js/.css → Layout do painel admin
        ├── Login.js/.css     → Tela de login
        ├── Dashboard.js/.css → Dashboard com métricas
        ├── Contatos.js/.css  → Gerenciamento de mensagens
        ├── Produtos.js/.css  → CRUD de produtos
        └── Galeria.js/.css   → Gerenciamento de galeria

backend/
├── server.js                 → Servidor Express principal
├── .env.example              → Exemplo de configuração
├── config/
│   └── database.js           → Pool de conexão MySQL
├── middleware/
│   └── auth.js               → Middleware JWT
└── routes/
    ├── auth.js               → Rotas de autenticação
    ├── contatos.js           → Rotas de contatos
    ├── produtos.js           → Rotas de produtos
    └── galeria.js            → Rotas de galeria
```

---

## 🔒 Segurança

- Senhas criptografadas com **bcryptjs** (10 rounds)
- Autenticação via **JWT** com expiração de 8h
- Rotas do CRM protegidas por middleware
- Validação de tipos de arquivo no upload
- Limite de tamanho de arquivo (5–8MB)
- CORS configurado para aceitar apenas o frontend

---

## 🚀 Possíveis Evoluções

- [ ] Envio de email automático ao receber contato
- [ ] Sistema de agendamento de banho/tosa
- [ ] Carrinho de compras e checkout
- [ ] Múltiplos administradores com perfis
- [ ] Integração com WhatsApp Business API
- [ ] Dashboard com gráficos de métricas
- [ ] Sistema de cupons e promoções
- [ ] App mobile com React Native

---

## 👨‍💻 Desenvolvido Para

Projeto acadêmico — Petshop **Melhor Amigo**  
Tecnologias: React + Node.js + MySQL  
Design: Verde & Branco | Moderno e Responsivo
