/* Cartões que viram, em "Os golpes mais comuns"
   Na frente, a mensagem que o golpista manda; atrás, como o golpe funciona e o que
   fazer. Toque, clique, Enter ou espaço viram o cartão. O verso fica escondido do
   leitor de tela até o cartão virar (o botão avisa com aria-expanded).
   Sem JavaScript, frente e verso aparecem um embaixo do outro. */
(function () {
  "use strict";

  var lista = document.querySelector(".cartoes");
  if (!lista) return;

  var ROTULO = { frente: "Ver como funciona", verso: "Ver a mensagem" };

  [].forEach.call(lista.querySelectorAll(".cartao"), function (cartao) {
    var botao = cartao.querySelector(".cartao-botao");
    var verso = cartao.querySelector(".cartao-verso");
    var rotulo = cartao.querySelector(".cartao-rotulo");
    if (!botao || !verso) return;

    function mostrar(virado) {
      cartao.classList.toggle("virado", virado);
      botao.setAttribute("aria-expanded", virado ? "true" : "false");
      verso.setAttribute("aria-hidden", virado ? "false" : "true");
      if (rotulo) rotulo.textContent = virado ? ROTULO.verso : ROTULO.frente;
    }

    botao.addEventListener("click", function () {
      mostrar(!cartao.classList.contains("virado"));
    });
    botao.hidden = false;
    mostrar(false);
  });

  lista.classList.add("cartoes-ativos");
})();
