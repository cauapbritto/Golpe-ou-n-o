/* Detector de golpe
   Em "Desconfie quando", a pessoa marca o que a mensagem tem e o detector diz quanto
   desconfiar. Ele ajuda a pensar, mas não garante nada: por isso nunca diz "é seguro".
   Sem JavaScript a caixa fica escondida, porque não teria o que fazer. */
(function () {
  "use strict";

  var caixa = document.querySelector(".detector");
  if (!caixa) return;

  var marcas = [].slice.call(caixa.querySelectorAll('input[type="checkbox"]'));
  var barra = caixa.querySelector(".detector-barra span");
  var veredito = caixa.querySelector(".detector-veredito");
  var FRASES = [
    "Nenhum sinal marcado.",
    "Um sinal já pede cuidado: confirme por outro caminho.",
    "Dois sinais: trate como golpe até confirmar.",
    "Tem cara de golpe. Não responda e não pague."
  ];

  function atualizar() {
    var n = marcas.filter(function (m) { return m.checked; }).length;
    barra.style.width = (n / marcas.length * 100) + "%";
    caixa.classList.toggle("alto", n >= 2);
    var frase = FRASES[Math.min(n, FRASES.length - 1)];
    if (veredito.textContent !== frase) veredito.textContent = frase;
  }

  marcas.forEach(function (m) { m.addEventListener("change", atualizar); });
  caixa.hidden = false;
  atualizar();
})();
