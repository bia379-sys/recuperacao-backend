const fs = require('fs'); 


function validarProduto(nome, quantidade) {
     if (!nome || nome.trim() === "") { 
        console.log("[ERRO] O nome do produto não pode ser vazio."); 
        return false; 
    } 
    if (!Number.isInteger(quantidade) || quantidade < 0) { 
        console.log("[ERRO] A quantidade deve ser um número inteiro não negativo."); 
        return false; 
    } 
    return true; 
} 


function cadastrarProduto(nome, quantidade) { 
    if (!validarProduto(nome, quantidade)) { 
        return; 
    } 
    let produtos = []; 

    
if (fs.existsSync('estoque.json')) { 
    const texto = fs.readFileSync('estoque.json', 'utf8'); 
    produtos = JSON.parse(texto); 
} 


const novoId = produtos.length > 0 ? produtos[produtos.length - 1].id + 1 : 1; 
const novoProduto = { 
    id: novoId, 
    nome: nome.trim(), 
    quantidade: quantidade 
}; 
produtos.push(novoProduto); 


fs.writeFileSync('estoque.json', JSON.stringify(produtos, null, 2), 'utf8'); 
console.log(`Produto "${novoProduto.nome}" cadastrado com sucesso (ID: ${novoProduto.id})!`); 
}

    console.log(" CADASTRANDO PRODUTOS NO ESTOQUE "); 
    cadastrarProduto("Motor Elétrico 5HP", 10); 
    cadastrarProduto("Válvula Solenóide", 25); 
    cadastrarProduto("Sensor de Presença", 40); 
    cadastrarProduto("Relé Térmico", 15); 
    

    console.log(" TESTANDO VALIDAÇÕES DE ERRO "); 
    cadastrarProduto("", 5);  
    cadastrarProduto("Bomba", -3); 