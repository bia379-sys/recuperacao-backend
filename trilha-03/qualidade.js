// Array contendo as medições registradas 
const medidas = [19.90, 20.15, 20.30, 19.75, 20.00]; 
// Inicialização dos contadores de aprovação e reprovação 
let aprovadas = 0; 
let reprovadas = 0; 
console.log("--- CONTROLE DE QUALIDADE ---"); 
// Laço para percorrer todas as medições do array 
for (let i = 0; i < medidas.length; i++) { 
    const medida = medidas[i]; 
// Regra de tolerância: entre 19.80 e 20.20 (inclusive) 
if (medida >= 19.80 && medida <= 20.20) { 
    console.log(`Medicao ${i + 1}: ${medida.toFixed(2)} mm -> APROVADA`);
     aprovadas++; 
} 
else {
     console.log(`Medicao ${i + 1}: ${medida.toFixed(2)} mm -> REPROVADA`); 
     reprovadas++; 
    } 
} 
// Exibição do resumo de contagem 
console.log("\n--- RESUMO DA INSPECAO ---"); 
console.log(`Total de Aprovadas: ${aprovadas}`); 
console.log(`Total de Reprovadas: ${reprovadas}`);