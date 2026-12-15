// Criando três objetos de produtos 
const produto1 = { id: 1, nome: "Chave de Fenda", quantidade: 15, preco: 12.50 }; 
const produto2 = { id: 2, nome: "Parafuso M6", quantidade: 100, preco: 0.50 }; 
const produto3 = { id: 3, nome: "Alicate Universal", quantidade: 8, preco: 35.00 }; 
// Guardando os objetos em um array 
const produtos = [produto1, produto2, produto3]; 
console.log("--- LISTAGEM DE PRODUTOS ---"); 
// Percorrendo o array com for para listar os nomes 
for (let i = 0; i < produtos.length; i++) {
     console.log(`Produto ${i + 1}: ${produtos[i].nome}`); 
}