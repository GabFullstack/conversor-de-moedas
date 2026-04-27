let timeout;

function autoConverter() {
  clearTimeout(timeout);
  timeout = setTimeout(converter, 400);
}

async function converter() {
  let valor = Number(document.getElementById("valor").value);
  let origem = document.getElementById("moeda-origem").value;
  let destino = document.getElementById("moeda-destino").value;

  let resultado = document.getElementById("resultado");

  // valor vazio
  if (!valor) {
    resultado.innerText = "R$ 0,00";
    return;
  }

  // mesma moeda
  if (origem === destino) {
    resultado.innerText = valor.toLocaleString("pt-BR", {
      style: "currency",
      currency: destino,
    });
    return;
  }

  try {
    let resposta = await fetch(`https://open.er-api.com/v6/latest/${origem}`);
    let dados = await resposta.json();

    let taxa = dados.rates[destino];

    if (!taxa) {
      resultado.innerText = "Erro na conversão";
      return;
    }

    let valorConvertido = valor * taxa;

    resultado.innerText = valorConvertido.toLocaleString("pt-BR", {
      style: "currency",
      currency: destino,
    });
  } catch (erro) {
    resultado.innerText = "Erro ao buscar cotação";
    console.error(erro);
  }
}

function inverterMoedas() {
  let origem = document.getElementById("moeda-origem");
  let destino = document.getElementById("moeda-destino");

  let temp = origem.value;
  origem.value = destino.value;
  destino.value = temp;

  converter();
}

// EVENTOS AUTOMÁTICOS
document.getElementById("valor").addEventListener("input", autoConverter);
document.getElementById("moeda-origem").addEventListener("change", converter);
document.getElementById("moeda-destino").addEventListener("change", converter);
