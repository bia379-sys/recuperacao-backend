const fs = require('fs'); 

const pecas = [
     { id: 1, nome: "Parafuso M8", quantidade: 50 }, 
     { id: 2, nome: "Porca Sextavada", quantidade: 100 }, 
     { id: 3, nome: "Arruela Lisa", quantidade: 75 } 
    ]; 

    fs.writeFileSync('pecas.json', JSON.stringify(pecas, null, 2), 'utf8'); 
    console.log("Arquivo 'pecas.json' gravado com sucesso contendo 3 peças!");