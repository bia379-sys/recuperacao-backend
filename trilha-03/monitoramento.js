function analisarTemperaturas(temperaturas) {

     if (temperaturas.length === 0) {
         console.log("[AVISO] Nenhuma leitura registrada no array. Operacao cancelada para evitar divisao por zero.");
         return;
     }
     let soma = 0;
     let alertas = 0;

     let maior = temperaturas[0];
     let menor = temperaturas[0];
     console.log("LEITURAS INDIVIDUAIS");
    
     for (let i = 0; i < temperaturas.length; i++) {
         const temp = temperaturas[i];
         soma += temp;

         if (temp > maior) {
             maior = temp;
         }
         if (temp < menor) {
             menor = temp;
         }

         if (temp > 80) {
             console.log(`Leitura ${i + 1}: ${temp} °C -> ALERTA`);
             alertas++;
         } else {
             console.log(`Leitura ${i + 1}: ${temp} °C -> NORMAL`);
         }
     }
     
     const media = soma / temperaturas.length;
     const porcentagemAlertas = (alertas / temperaturas.length) * 100;
     
     console.log(" INDICADORES DE MONITORAMENTO");
     console.log(`Media de Temperatura: ${media.toFixed(1)} °C`);
     console.log(`Maior Temperatura: ${maior} °C`);
     console.log(`Menor Temperatura: ${menor} °C`);
     console.log(`Quantidade de Alertas: ${alertas}`);
     console.log(`Porcentagem de Alertas: ${porcentagemAlertas.toFixed(1)}%`);
 } 
//  // EXECUÇÃO DOS TESTES SOLICITADOS NA ATIVIDADE
//  // TESTE 1: Array principal do desafio 
//  console.log("TESTE 1: LEITURAS PADRAO"); 
//  const leituras1 = [75, 85, 90, 78, 82]; analisarTemperaturas(leituras1); 
//  TESTE 2: Segundo conjunto (mínimo 5 itens, incluindo exatamente 80 °C) 
//  console.log("TESTE 2: INCLUINDO 80 °C"); 
//  const leituras2 = [75, 80, 90, 78, 82]; 
//  analisarTemperaturas(leituras2); 
 // TESTE 3: Array vazio (validação de segurança) 
 console.log("TESTE 3: ARRAY VAZIO"); 
 const leiturasVazio = []; analisarTemperaturas(leiturasVazio);
