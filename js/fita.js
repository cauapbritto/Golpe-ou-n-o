/* Fitas de alerta
   Com o mouse, as fitas param enquanto ele está em cima (CSS). No toque, o primeiro
   toque numa frase só para as fitas, para dar tempo de ler; o segundo abre a parte
   do site que explica a frase. Elas voltam a rolar sozinhas depois de alguns segundos
   ou quando a pessoa toca fora delas. */
(function () {
  "use strict";

  var PAUSA_MS = 6000;

  [].forEach.call(document.querySelectorAll(".tapes"), function (fitas) {
    var tipo = "mouse";
    var relogio = 0;

    function retomar() {
      clearTimeout(relogio);
      fitas.classList.remove("is-paused");
    }

    fitas.addEventListener("pointerdown", function (e) {
      tipo = e.pointerType || "mouse";
    });

    fitas.addEventListener("click", function (e) {
      var link = e.target.closest && e.target.closest("a");
      if (!link || tipo === "mouse") return;
      if (!fitas.classList.contains("is-paused")) {
        e.preventDefault();
        fitas.classList.add("is-paused");
        clearTimeout(relogio);
        relogio = setTimeout(retomar, PAUSA_MS);
        return;
      }
      retomar();
    });

    document.addEventListener("click", function (e) {
      if (!fitas.contains(e.target)) retomar();
    });
  });
})();
