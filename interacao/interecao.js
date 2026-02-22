//--------------------------

function calcular() {
  let ap_99pop = document.getElementById('ap_99pop');
  let ap_uber = window.document.getElementById('ap_uber');

  let total_km = window.document.getElementById('total_km');
  let media_de_consumo = window.document.getElementById('media_de_consumo');
  let valor_do_litro = window.document.getElementById('valor_do_litro').value;

  let real_km = window.document.getElementById('real_km');
  let res = window.document.getElementById('res');

  let consumo_diario = window.document.getElementById('consumo_diario');
  let litros_em_R$ = window.document.getElementById('litros_em_R$');

  let total_km_valor = Number(total_km.value); 
  let combustivel = Number(media_de_consumo.value);
  let valor_99pop = Number(ap_99pop.value);
  let valor_uber = Number(ap_uber.value);

  let consumo_em_litros = total_km_valor / combustivel;
  let custo_diario = consumo_em_litros * valor_do_litro;

  let valor_bruto = valor_99pop + valor_uber;
  let valor_liquido = valor_bruto - custo_diario;
  let km_rodados = valor_liquido / total_km_valor;

  valor_bruto_screen.innerHTML = ` --  Valor bruto: <strong>R$: ${valor_bruto}</strong>`;
  res.innerHTML = ` --  Valor liquído <strong>R$: ${valor_liquido.toFixed(2)}</strong>`;
  real_km.innerHTML = ` --  Seu kilometro saiu à: <strong>R$: ${km_rodados.toFixed(2)}</strong> por km rodados.`;
  litros_em_R$.innerHTML = ` --  Consumo de combústivel: Aproximadamente <strong>${consumo_em_litros.toFixed(2)} litros</strong> / <strong>R$: ${custo_diario.toFixed(2)}</strong>`;

  if (km_rodados.toFixed(2) <= Number(1.50)) {
    lucro_ou_perda.innerHTML = ` -- <strong>(ATENÇÃO)</strong> Obteve prejuízo!!!`
    
  } else {
    lucro_ou_perda.innerHTML = ` -- <strong id="parabens">(PARABÉNS)</strong> Obteve lucro!`
  };


  const dadosParaSalvar = {
    valor_bruto: valor_bruto,
    valor_liquido: valor_liquido,
    valor_por_km: km_rodados,
    media_consumo: combustivel,
    resultado: km_rodados <= 1.50 ? "Prejuízo" : "Lucro" // O Model exige essa STRING
  };

  fetch('http://localhost:3000/salvar', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dadosParaSalvar)
  }).then(res => res.json()).then(aviso => console.log("Salvo!", aviso));
};


// Seleciona o elemento HTML onde a data será exibida pelo seu ID
const dataAtualElemento = document.getElementById('data_atual');

function exibirDataAtual() {
  const hoje = new Date();

  const opcoes = {
    year: 'numeric',
    month: 'short', // 'numeric', '2-digit', 'long', 'short', 'narrow'
    day: 'numeric',
  };

  // Formata a data para uma string legível usando as opções
  const dataFormatada = hoje.toLocaleDateString('pt-BR', opcoes);

  // Atualiza o conteúdo do elemento HTML com a data formatada
  if (dataAtualElemento) { // Verifica se o elemento foi encontrado
    dataAtualElemento.innerHTML = `>> Data: <strong>${dataFormatada}</strong>`;
  };
    return dataFormatada; // Retorna a data formatada (opcional, mas útil)
};

// Chama a função para exibir a data assim que a página carrega
exibirDataAtual();

// Opcional: Atualizar a data em tempo real (a cada segundo, por exemplo)
// setInterval(exibirDataAtual, 1000);