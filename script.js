const botaoTokenizar = document.getElementById('botao-tokenizar');

botaoTokenizar.addEventListener('click', executarTokenizacao);

function executarTokenizacao() {
  const campoTexto = document.getElementById('origem-textual').value;
  const painelTokens = document.getElementById('visor-tokens');
  const tokens = extrairTokens(campoTexto);
  painelTokens.textContent = tokens.join(' / ');
}

function extrairTokens(texto) {
  // Utilizando regex unicode para separar tokens válidos
  return texto.split(/\P{L}+/u).filter(token => token.length > 0);
}
