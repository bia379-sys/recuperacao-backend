const manutencao = require("./funcoesManutencao"); 

function processarOrcamento(precoPeca, horas, valorHora, meses) { 

if (precoPeca < 0 || horas < 0 || valorHora < 0 || meses < 0) {
     console.log("[ERRO] Os valores de preço, horas e meses não podem ser negativos."); 
     return;
} 


const bruto = manutencao.calcularOrcamento(precoPeca, horas, valorHora); 
const valorDesconto = manutencao.aplicarDesconto(bruto); 
const valorFinal = bruto - valorDesconto; 
const statusGarantia = manutencao.verificarGarantia(meses); 


console.log("------------------------------------------"); 
console.log(`Preço da Peça: R$ ${precoPeca.toFixed(2)}`); 
console.log(`Mão de Obra (${horas}h x R$ ${valorHora.toFixed(2)}): R$ ${(horas * valorHora).toFixed(2)}`); 
console.log(`Orçamento Bruto: R$ ${bruto.toFixed(2)}`); 
console.log(`Desconto (5%): R$ ${valorDesconto.toFixed(2)}`); 
console.log(`Valor Final: R$ ${valorFinal.toFixed(2)}`); 
console.log(`Garantia: ${statusGarantia}`); 
} 


console.log(" TESTE 1: PEÇA R$ 100, 2H A R$ 50, 2 MESES "); 
processarOrcamento(100, 2, 50, 2); 
console.log(" TESTE 2: PEÇA R$ 100, 2H A R$ 50, 5 MESES "); 
processarOrcamento(100, 2, 50, 5); 
console.log(" TESTE 3: VALIDAÇÃO DE ENTRADA NEGATIVA "); 
processarOrcamento(-50, 2, 50, 2);