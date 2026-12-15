
const inventario = [ 
    { id: 101, nome: "Torno CNC", setor: "Usinagem", operacional: true }, 
    { id: 102, nome: "Prensa Hidráulica", setor: "Estamparia", operacional: false }, 
    { id: 103, nome: "Fresadora", setor: "Usinagem", operacional: true }, 
    { id: 104, nome: "Compressor de Ar", setor: "Manutenção", operacional: false }, 
    { id: 105, nome: "Injetora Plástica", setor: "Moldagem", operacional: true } 
]; 

function buscarPorId(lista, id) { 
    for (let i = 0; i < lista.length; i++) {
     if (lista[i].id === id) {
         return lista[i];
          } 
        } 
        return null; 
        } 


        console.log("1. INVENTÁRIO COMPLETO "); 
        for (let i = 0; i < inventario.length; i++) {
             const eq = inventario[i]; 
             const status = eq.operacional ? "OPERACIONAL" : "PARADO"; 
             console.log(`ID ${eq.id} | ${eq.nome} | Setor: ${eq.setor} | Status: ${status}`); 
            } 
            console.log("2. EQUIPAMENTOS PARADOS"); 
            for (let i = 0; i < inventario.length; i++) {
             if (inventario[i].operacional === false) {
              console.log(`ID ${inventario[i].id} | ${inventario[i].nome} (${inventario[i].setor})`); 
            } 
        } 
        console.log("3. CASOS DE TESTE DA BUSCA POR ID "); 


        const buscaExistente = buscarPorId(inventario, 103); 
        console.log("Busca ID 103 (Existente):", buscaExistente);


        const buscaInexistente = buscarPorId(inventario, 999); 
        console.log("Busca ID 999 (Inexistente):", buscaInexistente); 
        console.log(" 4. CONVERSÃO JSON (STRINGIFY E PARSE) "); 

        
        const inventarioJson = JSON.stringify(inventario, null, 2); 
        console.log("JSON Gerado com Sucesso."); 


        const inventarioRecuperado = JSON.parse(inventarioJson); 
        console.log(`Total de itens recuperados do JSON: ${inventarioRecuperado.length}`); 
        console.log(" 5. TRATAMENTO DE ERRO (TRY/CATCH) "); 


        const jsonMalformado = '{"id": 200, "nome": "Esmerilhadeira", setor: Usinagem'; 
        try {
         const dadoInvalido = JSON.parse(jsonMalformado); 
         console.log(dadoInvalido); 
        } 
        catch (erro) {
        console.log("[ERRO CAPTURADO] Falha ao processar JSON malformado:");
        console.log(`Mensagem de erro: ${erro.message}`); 
        }