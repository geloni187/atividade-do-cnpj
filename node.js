const https = require('https');

// Substitua pelo CNPJ que deseja consultar (apenas números)
const cnpj = '06990590000123'; 

const options = {
  hostname: 'receitaws.com.br',
  path: `/v1/cnpj/${cnpj}`,
  method: 'GET',
  headers: {
    'Accept': 'application/json'
  }
};

console.log(`[SISTEMA]: Iniciando consulta do CNPJ: ${cnpj}...`);

const req = https.request(options, (res) => {
  let data = '';

  // 1. Analisar o Código de Status HTTP
  console.log(`[STATUS]: ${res.statusCode}`);

  if (res.statusCode === 429) {
    console.log("ERRO 429: Limite de 3 consultas por minuto excedido. Aguarde!");
    return;
  }

  res.on('data', (chunk) => {
    data += chunk;
  });

  res.on('end', () => {
    try {
      // 2. Manipular dados no formato JSON
      const empresa = JSON.parse(data);

      if (empresa.status === "ERROR") {
        console.log(`ERRO DA API: ${empresa.message}`);
      } else {
        // 3. Exibir informações relevantes
        console.log("\n--- INFORMAÇÕES DA EMPRESA ---");
        console.log(`NOME: ${empresa.nome}`);
        console.log(`SITUAÇÃO: ${empresa.situacao}`);
        console.log(`ATIVIDADE: ${empresa.atividade_principal[0].text}`);
        console.log(`CIDADE/UF: ${empresa.municipio} - ${empresa.uf}`);
        console.log("------------------------------\n");
      }
    } catch (e) {
      console.error("Erro ao processar JSON:", e.message);
    }
  });
});

req.on('error', (error) => {
  console.error(`ERRO DE CONEXÃO: ${error.message}`);
});

req.end();if (cnpj.length !== 14) {
    resultadoDiv.innerHTML = '<p class="error">ERRO: CNPJ INVÁLIDO. REQUER 14 NÚMEROS.</p>';
    return;
}