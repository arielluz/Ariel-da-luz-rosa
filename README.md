# Simulado SAEP — Sistema de Gerenciamento de Estoque

Projeto desenvolvido para praticar os conhecimentos de Desenvolvimento de Sistemas, utilizando Node.js e PostgreSQL para implementar operações de gerenciamento de produtos e estoque.

## Sobre o projeto

Este projeto foi desenvolvido como parte dos estudos para o Simulado SAEP, com o objetivo de aplicar conceitos de programação, integração com banco de dados e desenvolvimento de aplicações utilizando JavaScript.

A aplicação funciona por meio de um menu interativo no terminal, permitindo cadastrar, consultar, atualizar e remover produtos de um banco de dados PostgreSQL.

## Funcionalidades

- **Listar produtos:** exibe os produtos cadastrados, incluindo informações de estoque e valores.
- **Cadastrar produtos:** permite registrar novos produtos com nome, categoria, quantidade em estoque e preço.
- **Buscar produtos:** realiza pesquisas por nome, permitindo localizar produtos cadastrados.
- **Atualizar estoque:** modifica a quantidade disponível de um produto.
- **Remover produtos:** exclui produtos cadastrados no banco de dados.

## Tecnologias utilizadas

- JavaScript (ES Modules)
- Node.js
- PostgreSQL
- Biblioteca `pg` para conexão com o banco de dados
- Biblioteca `prompt-sync` para entrada de dados pelo terminal

## Pré-requisitos

Para executar o projeto, é necessário ter instalado:

- [Node.js](https://nodejs.org/)
- [PostgreSQL](https://www.postgresql.org/)
- [Git](https://git-scm.com/)

Também é necessário configurar o banco de dados utilizado pela aplicação.

## Como executar

### 1. Clonar o repositório

```bash
git clone https://github.com/arielluz/arielluz.git
```

### 2. Acessar a pasta do projeto

Entre na pasta que contém o arquivo `package.json` e o arquivo `app.js`.

### 3. Instalar as dependências

```bash
npm install
```

### 4. Configurar o banco de dados

A aplicação utiliza o banco de dados PostgreSQL chamado `Almoxarifado`.

Configure a conexão no arquivo `app.js`, ajustando as informações de acesso conforme o ambiente local.

O banco de dados deve possuir uma tabela `produtos`, com os campos necessários para armazenar nome, categoria, estoque e preço.

### 5. Executar a aplicação

```bash
node app.js
```

Após a execução, o menu interativo será exibido no terminal.

## Objetivo acadêmico

O projeto tem como finalidade consolidar conhecimentos adquiridos durante o curso Técnico em Desenvolvimento de Sistemas, especialmente na utilização de JavaScript, manipulação de dados, integração com banco de dados e implementação de operações CRUD.

## Autor

**Ariel da Luz Rosa**

Estudante de Desenvolvimento de Sistemas | Desenvolvedor Full Stack em formação

[GitHub](https://github.com/arielluz)
