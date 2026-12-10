
const entrada = require("readline-sync");

 const cliente = entrada.question("Nome do cliente: "); 
 const quantidade = Number(entrada.question("Quantidade de produtos: ")); 
 const precoUnitario = Number(entrada.question("Preco unitario (R$): ")); 

 if (Number.isNaN(quantidade) || Number.isNaN(precoUnitario) || quantidade <= 0 || precoUnitario < 0) { 
    console.log("\\n[ERRO] Entrada invalida! A quantidade deve ser maior que zero e o preco nao pode ser negativo."); 
} 
else {  
    const subtotal = quantidade * precoUnitario; 
    let desconto = 0; 
    if (subtotal >= 200) { 
        desconto = subtotal * 0.10; 
}  
    const total = subtotal - desconto;  
    console.log("RESUMO DA COMPRA"); 
    console.log(`Cliente: ${cliente}`); 
    console.log(`Subtotal: R$ ${subtotal.toFixed(2)}`); 
    console.log(`Desconto: R$ ${desconto.toFixed(2)}`); 
    console.log(`Total a pagar: R$ ${total.toFixed(2)}`); 
}