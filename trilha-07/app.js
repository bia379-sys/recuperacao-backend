const fs = require('fs');
const path = require('path');
const readline = require('readline-sync');

const ARQUIVO_ESTOQUE = path.join(__dirname, 'estoque.json');

function carregarDados() {
  if (!fs.existsSync(ARQUIVO_ESTOQUE)) {
    salvarDados([]);
    return [];
  }

  const conteudo = fs.readFileSync(ARQUIVO_ESTOQUE, 'utf8');

  try {
    return JSON.parse(conteudo);
  } catch (erro) {
    throw new Error(
      `Falha ao interpretar o arquivo estoque.json: ${erro.message}`,
    );
  }
}

function salvarDados(dados) {
  fs.writeFileSync(
    ARQUIVO_ESTOQUE,
    JSON.stringify(dados, null, 2),
    'utf8',
  );
}

function gerarProximoId(dados) {
  if (dados.length === 0) {
    return 1;
  }

  const maiorId = Math.max(...dados.map((item) => item.id));
  return maiorId + 1;
}

function buscarIndice(dados, id) {
  return dados.findIndex((item) => item.id === id);
}

function cadastrarMaterial(dados) {
  console.log('\n--- CADASTRAR NOVO MATERIAL ---');

  const nome = readline.question('Nome do material: ').trim();
  if (!nome) {
    console.log('[ERRO] O nome do material nao pode ser vazio.');
    return;
  }

  const categoria = readline.question('Categoria: ').trim();
  const quantidade = Number(readline.question('Quantidade: '));
  if (!Number.isInteger(quantidade) || quantidade < 0) {
    console.log('[ERRO] A quantidade deve ser um numero inteiro nao negativo.');
    return;
  }

  const valorUnitario = Number(readline.question('Valor unitario (R$): '));
  if (!Number.isFinite(valorUnitario) || valorUnitario <= 0) {
    console.log('[ERRO] O valor unitario deve ser um numero positivo.');
    return;
  }

  const novoMaterial = {
    id: gerarProximoId(dados),
    nome,
    categoria,
    quantidade,
    valorUnitario,
  };

  dados.push(novoMaterial);
  salvarDados(dados);
  console.log(
    `[SUCESSO] Material "${nome}" cadastrado com sucesso (ID: ${novoMaterial.id})!`,
  );
}

function listarMateriais(dados) {
  console.log('\n--- LISTAGEM COMPLETA DO ESTOQUE ---');

  if (dados.length === 0) {
    console.log('Nenhum material cadastrado no estoque.');
    return;
  }

  let totalGeral = 0;

  dados.forEach((item) => {
    const totalItem = item.quantidade * item.valorUnitario;
    totalGeral += totalItem;

    console.log(
      `ID: ${item.id} | Nome: ${item.nome} | Categoria: ${item.categoria} | Qtd: ${item.quantidade} | Unit: R$ ${item.valorUnitario.toFixed(2)} | Total: R$ ${totalItem.toFixed(2)}`,
    );
  });

  console.log('--------------------------------------------------');
  console.log(`Valor Total em Estoque: R$ ${totalGeral.toFixed(2)}`);
}

function consultarPorId(dados) {
  console.log('\n--- CONSULTAR MATERIAL POR ID ---');

  const id = Number(readline.question('Digite o ID do material: '));
  if (!Number.isInteger(id)) {
    console.log('[ERRO] ID invalido.');
    return;
  }

  const indice = buscarIndice(dados, id);
  if (indice === -1) {
    console.log(`[AVISO] Nenhum material localizado com o ID ${id}.`);
    return;
  }

  const item = dados[indice];
  const totalItem = item.quantidade * item.valorUnitario;

  console.log(`\n[LOCALIZADO] ID: ${item.id}`);
  console.log(`Nome: ${item.nome}`);
  console.log(`Categoria: ${item.categoria}`);
  console.log(`Quantidade: ${item.quantidade}`);
  console.log(`Valor Unitario: R$ ${item.valorUnitario.toFixed(2)}`);
  console.log(`Valor Total do Item: R$ ${totalItem.toFixed(2)}`);
}

function atualizarMaterial(dados) {
  console.log('\n--- ATUALIZAR MATERIAL ---');

  const id = Number(
    readline.question('Digite o ID do material a atualizar: '),
  );
  const indice = buscarIndice(dados, id);

  if (indice === -1) {
    console.log(`[AVISO] Nenhum material localizado com o ID ${id}.`);
    return;
  }

  const item = dados[indice];
  console.log(
    `Atualizando "${item.nome}" (Qtd atual: ${item.quantidade}, R$ ${item.valorUnitario.toFixed(2)})`,
  );

  const novaQtdTexto = readline.question(
    'Nova quantidade (Enter para manter atual): ',
  );
  let novaQuantidade = item.quantidade;

  if (novaQtdTexto.trim() !== '') {
    novaQuantidade = Number(novaQtdTexto);
    if (!Number.isInteger(novaQuantidade) || novaQuantidade < 0) {
      console.log('[ERRO] Quantidade invalida. Atualizacao cancelada.');
      return;
    }
  }

  const novoPrecoTexto = readline.question(
    'Novo valor unitario (Enter para manter atual): ',
  );
  let novoValorUnitario = item.valorUnitario;

  if (novoPrecoTexto.trim() !== '') {
    novoValorUnitario = Number(novoPrecoTexto);
    if (!Number.isFinite(novoValorUnitario) || novoValorUnitario <= 0) {
      console.log('[ERRO] Valor unitario invalido. Atualizacao cancelada.');
      return;
    }
  }

  item.quantidade = novaQuantidade;
  item.valorUnitario = novoValorUnitario;
  salvarDados(dados);
  console.log(`[SUCESSO] Material ID ${id} atualizado com sucesso!`);
}

function excluirMaterial(dados) {
  console.log('\n--- EXCLUIR MATERIAL ---');

  const id = Number(readline.question('Digite o ID do material a excluir: '));
  const indice = buscarIndice(dados, id);

  if (indice === -1) {
    console.log(`[AVISO] Nenhum material localizado com o ID ${id}.`);
    return;
  }

  const item = dados[indice];
  const confirmacao = readline
    .question(`Deseja realmente excluir "${item.nome}" (ID ${id})? (s/n): `)
    .trim()
    .toLowerCase();

  if (confirmacao !== 's') {
    console.log('Operacao de exclusao cancelada.');
    return;
  }

  dados.splice(indice, 1);
  salvarDados(dados);
  console.log(`[SUCESSO] Material ID ${id} removido com sucesso.`);
}

function menu() {
  const dados = carregarDados();
  let opcao = '';

  while (opcao !== '0') {
    console.log('\n====================================');
    console.log(' SISTEMA DE ESTOQUE DA MANUTENÇÃO ');
    console.log('====================================');
    console.log('1. Cadastrar Material');
    console.log('2. Listar Materiais');
    console.log('3. Consultar por ID');
    console.log('4. Atualizar Material');
    console.log('5. Excluir Material');
    console.log('0. Sair');
    console.log('====================================');

    opcao = readline.question('Escolha uma opcao: ').trim();

    switch (opcao) {
      case '1':
        cadastrarMaterial(dados);
        break;
      case '2':
        listarMateriais(dados);
        break;
      case '3':
        consultarPorId(dados);
        break;
      case '4':
        atualizarMaterial(dados);
        break;
      case '5':
        excluirMaterial(dados);
        break;
      case '0':
        console.log('\nSaindo do sistema... Ate logo!');
        break;
      default:
        console.log('\n[OPCAO INVALIDA] Escolha uma opcao valida entre 0 e 5.');
    }
  }
}

try {
  menu();
} catch (erro) {
  console.error(`[ERRO] ${erro.message}`);
  process.exitCode = 1;
}
