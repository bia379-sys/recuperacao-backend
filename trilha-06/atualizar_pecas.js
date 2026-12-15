const fs = require('fs'); 
// Leitura e parse do arquivo pecas.json 
const texto = fs.readFileSync('pecas.json', 'utf8'); 
const pecas = JSON.parse(texto); 
// Localização da peça pelo ID (exemplo: id = 2) 
const idBusca = 2; 
const pecaEncontrada = pecas.find(p => p.id === idBusca); 
if (pecaEncontrada) {
    //Aumento da quantidade de estoque 
    pecaEncontrada.quantidade += 20; 
    // Gravação das alterações atualizadas no arquivo pecas.json 
    fs.writeFileSync('pecas.json', JSON.stringify(pecas, null, 2), 'utf8'); 
    console.log(`Quantidade da peça "${pecaEncontrada.nome}" (ID ${pecaEncontrada.id}) atualizada para ${pecaEncontrada.quantidade}!`); 
        } else { 
            console.log("Peça não encontrada."); 
        }