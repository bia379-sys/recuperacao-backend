// Função que converte minutos para horas 
function converterMinutos(minutos) { 
    return minutos / 60; 
} 

console.log("EXERCÍCIO 1: CONVERSOR DE TEMPO"); 
console.log(`120 minutos ->; ${converterMinutos(120)} horas`); 
console.log(`90 minutos ->; ${converterMinutos(90)} horas`); 


// Importando o módulo de funções de frete 
const frete = require("./funcoesFrete"); 
console.log(" EXERCÍCIO 3: SISTEMA DE FRETES MODULAR "); 


const kmTeste1 = 50; 
const valor1 = frete.calcularFrete(kmTeste1); 
const prazo1 = frete.verificarPrazo(kmTeste1); 
console.log(`Teste 1 (${kmTeste1} km): R$ ${valor1.toFixed(2)} | Prazo: ${prazo1}`); 

 
const kmTeste2 = 120; 
const valor2 = frete.calcularFrete(kmTeste2); 
const prazo2 = frete.verificarPrazo(kmTeste2); 
console.log(`Teste 2 (${kmTeste2} km): R$ ${valor2.toFixed(2)} | Prazo: ${prazo2}`); 