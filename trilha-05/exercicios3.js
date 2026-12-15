// Array de objetos inicial
const equipamentos = [
  { id: 1, nome: "Furadeira de Bancada" },
  { id: 2, nome: "Esmerilhadeira" },
  { id: 3, nome: "Compressor de Ar" }
];

// 1. Converter o array de objetos em texto JSON
const textoJson = JSON.stringify(equipamentos, null, 2);

console.log(" TEXTO JSON GERADO ");
console.log(textoJson);

// 2. Reconverter o texto JSON de volta para objeto/array JavaScript
const objetoReconvertido = JSON.parse(textoJson);

console.log(" VERIFICAÇÃO DE DADOS ");
// Exibindo o primeiro nome da lista reconvertida
console.log(`Primeiro equipamento: ${objetoReconvertido.nome}`);

