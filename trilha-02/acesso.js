

const entrada = require("readline-sync");


const idade = Number(entrada.question("Digite a sua idade: "));
const autorizacaoInput = entrada.question("Possui autorizacao? (S/N): ");


const autorizacao = autorizacaoInput.toUpperCase();


if (Number.isNaN(idade) || idade < 0) {
  console.log("\n[ERRO] Idade invalida! Digite um valor numerico valido.");
} else {

  if (idade >= 18 && autorizacao === "S") {
    console.log("\n[ACESSO PERMITIDO] Acesso liberado com sucesso.");
  } else {
    console.log("\n[ACESSO NEGADO] Voce nao atende aos requisitos para acesso.");
  }
}
