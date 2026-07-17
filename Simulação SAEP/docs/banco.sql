CREATE TABLE IF NOT EXISTS produtos (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    categoria VARCHAR(50) NOT NULL,
    estoque INTEGER NOT NULL,
    preco NUMERIC(10,2) NOT NULL,
    descricao TEXT
);


INSERT INTO produtos(nome, categoria, estoque, preco, descricao)
VALUES
('Papel Higienico', 'Limpeza', 30, 40, 'Rolo de papel higiênico');

INSERT INTO produtos(nome, categoria, estoque, preco, descricao)
VALUES
('Papel Toalha', 'Limpeza', 40, 30, 'Papel toalha para cozinha');

INSERT INTO produtos(nome, categoria, estoque, preco, descricao)
VALUES
('Alcool', 'Limpeza', 20, 50, 'Álcool para higienização');

INSERT INTO produtos(nome, categoria, estoque, preco, descricao)
VALUES
('Detergente', 'Limpeza', 10, 40, 'Detergente líquido');

INSERT INTO produtos(nome, categoria, estoque, preco, descricao)
VALUES
('Água Sanitária', 'Limpeza', 20, 10, 'Produto para limpeza pesada');