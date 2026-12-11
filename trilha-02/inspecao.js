const entrada = require("readline-sync");


const codigoPeca = entrada.question("Digite o codigo da peca: ");
const medida = Number(entrada.question("Digite a medida da peca (em mm): "));

if (Number.isNaN(medida) || medida <= 0) {
  console.log("\n[AVISO] Dado invalido! A medida deve ser um numero maior que zero.");
} 
else {
  let situacao = "";

  if (medida >= 19.80 && medida <= 20.20) {
    situacao = "APROVADA";
  } else {
    situacao = "REPROVADA";
  }


  console.log("\n--- RESULTADO DA INSPECAO ---");
  console.log(`Codigo da Peca: ${codigoPeca}`);
  console.log(`Medida Registrada: ${medida.toFixed(2)} mm`);
  console.log(`Situacao Final: ${situacao}`);
}
