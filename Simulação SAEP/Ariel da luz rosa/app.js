import pg from 'pg';
import promptSync from 'prompt-sync';

const { Client } = pg;
const prompt = promptSync();


function criarCliente() {
    return new Client({
        host: 'localhost',
        port: 5432,
        user: 'postgres',
        password: 'root',
        database: 'Almoxarifado'
    });
}
// LISTAR PRODUTOS
async function listarProdutos() {
    const client = criarCliente();

    try {
        await client.connect();

        const resultado = await client.query(
            'SELECT * FROM produtos ORDER BY id'
        );

        console.log("\n=== PRODUTOS ===");

        if (resultado.rows.length === 0) {
            console.log("Nenhum produto cadastrado.");
            return;
        }

        resultado.rows.forEach(produtos => {
            console.log("--------------------------");
            console.log(`[${produtos.id}] ${produtos.nome}`);
            console.log(`Estoque: ${produtos.estoque}`);
            console.log(`Valor: R$ ${produtos.valor}`);
        });

    } catch (erro) {
        console.log("Erro ao listar:", erro.message);
    } finally {
        await client.end();
    }
}


// CADASTRAR PRODUTO
async function cadastrarProduto() {
    const client = criarCliente();

    try {
        const nome = prompt("Nome do produto: ");
        const categoria = parseFloat(prompt("Categoria: "));
        const estoque = parseInt(prompt("Quantidade em estoque: "));
        const preco = parseFloat(prompt("Preco: "));

        await client.connect();

        await client.query(
            `INSERT INTO produtos(nome, categoria, estoque, preco)
             VALUES($1, $2, $3, $4)`,
            [nome, categoria, estoque, preco]
        );

        console.log("Produto cadastrado com sucesso!");

    } catch (erro) {
        console.log("Erro ao cadastrar:", erro.message);
    } finally {
        await client.end();
    }
}


// BUSCAR PRODUTO
async function buscarProdutoPorNome() {
    const client = criarCliente();

    try {
        const nome = prompt("Nome para buscar: ");

        await client.connect();

        const resultado = await client.query(
            `SELECT * FROM produtos
             WHERE nome ILIKE $1`,
            [`%${nome}%`]
        );


        if (resultado.rows.length === 0) {
            console.log("Produto não encontrado.");
            return;
        }


        console.log("\n=== RESULTADO ===");

        resultado.rows.forEach(produtos => {
            console.log("--------------------------");
            console.log(`[${produtos.id}] ${produtos.nome}`);
            console.log(`Estoque: ${produtos.estoque}`);
            console.log(`Valor: R$ ${produtos.preco}`);
        });


    } catch (erro) {
        console.log("Erro ao buscar:", erro.message);
    } finally {
        await client.end();
    }
}


// ATUALIZAR ESTOQUE
async function atualizarEstoque() {
    const client = criarCliente();

    try {
        await client.connect();

        const produtos = await client.query(
            'SELECT id, nome, estoque FROM produtos ORDER BY nome'
        );


        console.log("\n=== PRODUTOS ===");

        produtos.rows.forEach(produtos => {
            console.log(
                `[${produtos.id}] ${produtos.nome} - Estoque: ${produtos.estoque}`
            );
        });


        const id = parseInt(prompt("ID do produto: "));
        const estoque = parseInt(prompt("Novo estoque: "));


        const resultado = await client.query(
            `UPDATE produtos
             SET estoque = $1
             WHERE id = $2
             RETURNING *`,
            [estoque, id]
        );


        if(resultado.rows.length === 0){
            console.log("Produto não encontrado.");
        }
        else{
            console.log("Estoque atualizado!");
        }


    } catch (erro) {
        console.log("Erro ao atualizar:", erro.message);
    } finally {
        await client.end();
    }
}


// REMOVER PRODUTO
async function removerProduto() {
    const client = criarCliente();

    try {
        await client.connect();

        const produtos = await client.query(
            'SELECT id, nome FROM produtos ORDER BY nome'
        );


        console.log("\n=== REMOVER PRODUTO ===");

        produtos.rows.forEach(produtos => {
            console.log(`[${produtos.id}] ${produtos.nome}`);
        });


        const id = parseInt(prompt("ID para remover: "));


        const resultado = await client.query(
            `DELETE FROM produtos
             WHERE id = $1
             RETURNING nome`,
            [id]
        );


        if(resultado.rows.length === 0){
            console.log("Produto não encontrado.");
        }
        else{
            console.log(
                `Produto removido: ${resultado.rows[0].nome}`
            );
        }


    } catch (erro) {
        console.log("Erro ao remover:", erro.message);
    } finally {
        await client.end();
    }
}



async function menu() {

    let opcao = "";

    while(opcao !== "0") {

        console.log(`
==========================
     MERCADO CLEITINHO
==========================

1 - Listar produtos
2 - Cadastrar produto
3 - Buscar produto
4 - Atualizar estoque
5 - Remover produto
0 - Sair
        `);


        opcao = prompt("Escolha: ");


        switch(opcao){

            case "1":
                await listarProdutos();
                break;

            case "2":
                await cadastrarProduto();
                break;

            case "3":
                await buscarProdutoPorNome();
                break;

            case "4":
                await atualizarEstoque();
                break;

            case "5":
                await removerProduto();
                break;

            case "0":
                console.log("Encerrando...");
                break;

            default:
                console.log("Opção inválida.");
        }
    }
}


menu();