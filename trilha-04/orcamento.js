const {
    calcularOrcamento,
    verificarGarantia,
    aplicarDesconto
} = require("./funcoesManutencao");

const total = calcularOrcamento(50, 2, 40);
const garantia = verificarGarantia(2);
const desconto = aplicarDesconto(total);

console.log("EXERCÍCIO 2: ORÇAMENTO DE OFICINA");
console.log(`Total do Orçamento: R$ ${total.toFixed(2)}`);
console.log(`Garantia: ${garantia}`);
console.log(`Desconto de 5%: R$ ${desconto.toFixed(2)}`);