// Geração do número secreto entre 1 e 100
const numeroSecreto = Math.floor(Math.random() * 100) + 1;
const maxTentativas = 10;
let tentativasRestantes = maxTentativas;

const inputPalpite = document.getElementById("palpite");
const botaoChutar = document.getElementById("botaoChutar");
const mensagem = document.getElementById("mensagem");
const tentativasEl = document.getElementById("tentativasRestantes");

tentativasEl.textContent = `Tentativas restantes: ${tentativasRestantes}`;

botaoChutar.addEventListener("click", () => {
  const palpite = parseInt(inputPalpite.value);

  if (isNaN(palpite) || palpite < 1 || palpite > 100) {
    mensagem.textContent = "Por favor, insira um número válido entre 1 e 100.";
    return;
  }

  if (tentativasRestantes <= 0) {
    mensagem.textContent = `Você perdeu! O número secreto era ${numeroSecreto}.`;
    botaoChutar.disabled = true;
    return;
  }

  tentativasRestantes--;

  if (palpite === numeroSecreto) {
    mensagem.textContent = "🎉 Parabéns! Você acertou!";
    botaoChutar.disabled = true;
  } else if (palpite < numeroSecreto) {
    mensagem.textContent = "O número secreto é maior!";
  } else {
    mensagem.textContent = "O número secreto é menor!";
  }

  if (tentativasRestantes === 0 && palpite !== numeroSecreto) {
    mensagem.textContent = `Você perdeu! O número secreto era ${numeroSecreto}.`;
    botaoChutar.disabled = true;
  }

  tentativasEl.textContent = `Tentativas restantes: ${tentativasRestantes}`;
  inputPalpite.value = "";
  inputPalpite.focus();
});
