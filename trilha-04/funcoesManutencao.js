// Função que calcula o custo bruto (peça + mão de obra) 
function calcularOrcamento(precoPeca, horas, valorHora) {
    return precoPeca + (horas * valorHora);
} 
// Função que verifica se a manutenção está dentro do prazo de garantia (até 3 meses) 
function verificarGarantia(meses) {
    if (meses <= 3) {
         return "EM GARANTIA"; 
        } else { return "FORA DA GARANTIA";

        } 
    } 
    // Função que calcula o valor do desconto de 5% sobre o total bruto 
    function aplicarDesconto(total) {
         return total * 0.05; 
    } 
    // Exportação das funções para uso no app.js 
module.exports = { calcularOrcamento, verificarGarantia, aplicarDesconto };