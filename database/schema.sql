-- ============================================================
-- Petshop "Melhor Amigo" - Schema do Banco de Dados
-- ============================================================

CREATE DATABASE IF NOT EXISTS melhor_amigo CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE melhor_amigo;

-- Tabela de usuários (administradores do CRM)
CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de contatos (formulário do site)
CREATE TABLE IF NOT EXISTS contatos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    telefone VARCHAR(20),
    mensagem TEXT NOT NULL,
    newsletter BOOLEAN DEFAULT FALSE,
    lido BOOLEAN DEFAULT FALSE,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de produtos
CREATE TABLE IF NOT EXISTS produtos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    descricao TEXT,
    categoria ENUM('racao', 'tosa', 'banho', 'brinquedos', 'higiene') NOT NULL,
    preco DECIMAL(10,2),
    imagem VARCHAR(255),
    destaque BOOLEAN DEFAULT FALSE,
    ativo BOOLEAN DEFAULT TRUE,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tabela de galeria
CREATE TABLE IF NOT EXISTS galeria (
    id INT AUTO_INCREMENT PRIMARY KEY,
    imagem VARCHAR(255) NOT NULL,
    legenda VARCHAR(255),
    ordem INT DEFAULT 0,
    ativo BOOLEAN DEFAULT TRUE,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- Dados iniciais (seed)
-- ============================================================

-- Administrador padrão (senha: admin123)
-- Hash gerado com bcrypt rounds=10
INSERT INTO usuarios (nome, email, senha) VALUES
('Administrador', 'admin@melhoramigo.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi');

-- Produtos de exemplo
INSERT INTO produtos (nome, descricao, categoria, preco, imagem, destaque) VALUES
('Ração Premium Adultos', 'Ração balanceada para cães adultos, rica em proteínas e vitaminas essenciais para uma vida saudável.', 'racao', 89.90, NULL, TRUE),
('Ração Filhotes Super', 'Formulação especial para filhotes com DHA para desenvolvimento cerebral e cálcio para ossos fortes.', 'racao', 74.90, NULL, FALSE),
('Ração Premium para Gatos', 'Ração completa para gatos adultos com taurina e ômega-3 para pelagem brilhante.', 'racao', 69.90, NULL, FALSE),
('Tosa Higiênica', 'Tosa das regiões íntimas, patinhas e focinho para manter seu pet sempre limpo e confortável.', 'tosa', 45.00, NULL, TRUE),
('Tosa na Tesoura', 'Tosa artística feita com tesoura por tosadores especializados, modelando o pelo com precisão.', 'tosa', 85.00, NULL, FALSE),
('Tosa Completa', 'Tosa completa incluindo banho, secagem, escovação e acabamento profissional.', 'tosa', 120.00, NULL, TRUE),
('Banho Relaxante', 'Banho com produtos premium, massagem relaxante e hidratação profunda do pelo.', 'banho', 55.00, NULL, TRUE),
('Banho Anti-Pulgas', 'Banho com shampoo especial anti-pulgas e carrapatos, seguro e eficaz para seu pet.', 'banho', 65.00, NULL, FALSE),
('Banho & Perfume', 'Banho completo com hidratação e colônia especial para pets, deixando seu animal cheiroso por dias.', 'banho', 70.00, NULL, FALSE),
('Bola Interativa', 'Bola resistente com apito interno para estimular a brincadeira e o exercício físico do seu pet.', 'brinquedos', 29.90, NULL, FALSE),
('Kit Mordedor', 'Kit com 3 mordedores de diferentes texturas para a saúde dental do seu cão.', 'brinquedos', 49.90, NULL, FALSE),
('Arranhador para Gatos', 'Arranhador multinível com sisal natural, ideal para gatos exercitarem suas unhas.', 'brinquedos', 89.90, NULL, FALSE),
('Shampoo Neutro', 'Shampoo de uso geral, dermatologicamente testado, suave para a pele sensível dos pets.', 'higiene', 24.90, NULL, FALSE),
('Condicionador Hidratante', 'Condicionador com manteiga de karité e argan para pelo macio e brilhante.', 'higiene', 27.90, NULL, FALSE),
('Escova Dental Kit', 'Kit com escova e pasta dental especial para pets, sabor frango, para higiene oral completa.', 'higiene', 32.90, NULL, FALSE);

-- Galeria de exemplo
INSERT INTO galeria (imagem, legenda, ordem) VALUES
('gallery-1.jpg', 'Golden Retriever feliz após banho', 1),
('gallery-2.jpg', 'Tosa artística em Poodle', 2),
('gallery-3.jpg', 'Gato relaxado em nossa clínica', 3),
('gallery-4.jpg', 'Filhote de Labrador curtindo o banho', 4),
('gallery-5.jpg', 'Yorkshire após tosa completa', 5),
('gallery-6.jpg', 'Shih Tzu pronto para a foto', 6);
