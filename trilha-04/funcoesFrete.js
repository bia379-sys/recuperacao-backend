// Função que calcula o valor do frete (R$ 2,10 por km) 
function calcularFrete(km) {
     return km * 2.10;
} 

function verificarPrazo(km) {
     if (km <= 99) {
         return "1 dia útil";
} else {
     return "3 a 5 dias úteis";
    } 
} 

module.exports = { calcularFrete, verificarPrazo };