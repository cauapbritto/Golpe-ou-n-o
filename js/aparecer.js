/* O que aparece quando chega na tela
   - Títulos de seção: o fio de cima se desenha e o texto sobe por trás dele.
   - Prints: o carimbo GOLPE bate em cada um.
   - Golpes comuns: três mensagens de golpe chegam na tela de bloqueio, uma depois da outra.
   Só esconde algo para animar quando há JavaScript e a pessoa não pediu para reduzir o
   movimento; fora isso, tudo já aparece pronto. Nada muda de tamanho: a página não pula. */
(function () {
  "use strict";

  var reduzir = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduzir || !("IntersectionObserver" in window)) return;

  var ENTRE_MENSAGENS = 800; // ms entre uma notificação e a próxima
  document.documentElement.classList.add("aparecer");

  // o texto do título vai para um span, que é o que sobe
  [].forEach.call(document.querySelectorAll(".section-title"), function (h) {
    var texto = document.createElement("span");
    texto.className = "titulo-texto";
    while (h.firstChild) texto.appendChild(h.firstChild);
    h.appendChild(texto);
  });

  function quandoChegar(seletor, margem, fazer) {
    var observador = new IntersectionObserver(function (itens) {
      itens.forEach(function (item) {
        if (!item.isIntersecting) return;
        observador.unobserve(item.target);
        fazer(item.target);
      });
    }, { rootMargin: margem });
    [].forEach.call(document.querySelectorAll(seletor), function (el) { observador.observe(el); });
  }

  quandoChegar(".section-title", "0px 0px -12% 0px", function (h) { h.classList.add("chegou"); });
  quandoChegar(".print-carimbo", "0px 0px -15% 0px", function (c) { c.classList.add("bateu"); });
  quandoChegar(".notificacoes", "0px 0px -20% 0px", function (lista) {
    [].forEach.call(lista.children, function (n, i) {
      setTimeout(function () { n.classList.add("chegou"); }, i * ENTRE_MENSAGENS);
    });
  });
})();
