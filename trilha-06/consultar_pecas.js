const fs = require('fs');

// Leitura do arquivo pecas.json
const texto = fs.readFileSync('pecas.json', 'utf8');

// Conversão do texto JSON para array de objetos JavaScript
const pecas = JSON.parse(texto);

console.log("--- LISTAGEM DE PEÇAS ---");
for (const peca of pecas) {
  console.log(`ID: ${peca.id} | Nome: ${peca.nome} | Quantidade: ${peca.quantidade}`);
}

console.log(`\nTotal de registros: ${pecas.length}`);
