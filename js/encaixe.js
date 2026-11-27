/* Encaixe suave entre as seções
   Quando a pessoa rola com a roda do mouse, o trackpad ou o dedo e para perto do
   começo de uma seção, a página desliza devagar até a seção encaixar logo abaixo
   do cabeçalho. Só encaixa no sentido em que a pessoa vinha rolando e só quando a
   seção está perto: no meio de uma seção comprida, a página fica onde parou.
   Não age depois de cliques, links, teclado ou zoom, e fica desligado com
   "reduzir movimento".
   Onde uma seção cobre a outra (js/capas.js) e no fim, com o rodapé aparecendo por
   baixo, o encaixe não age: a folha só anda quando a pessoa rola. */
(function () {
  "use strict";

  var DURACAO = 800;   // ms que o deslize leva
  var ESPERA = 160;    // ms parado antes de começar a encaixar
  var ALCANCE = 0.22;  // até que distância encaixa, em fração da altura da tela

  var raiz = document.documentElement;
  var cabecalho = document.querySelector(".site-header");
  var secoes = [].slice.call(document.querySelectorAll("main > section"));
  if (!secoes.length || !window.requestAnimationFrame) return;
  var reduzir = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var capas = window.GolpeCapas || null;

  var livre = false;     // a última rolagem veio da roda, do trackpad ou do dedo
  var tocando = false;
  var animando = false;
  var direcao = 0;       // 1 descendo, -1 subindo
  var ultimaY = posicao();
  var quadro = 0;
  var relogio = 0;

  function limite() {
    return Math.max(0, raiz.scrollHeight - window.innerHeight);
  }

  // o "quique" do iPhone e do Mac passa do limite; isso não conta como mudar de sentido
  function posicao() {
    return Math.min(limite(), Math.max(0, window.pageYOffset));
  }

  // mede como se nenhuma seção estivesse presa por baixo de outra
  function semCapas(medir) {
    return capas ? capas.semCapas(medir) : medir();
  }

  // onde cada seção encaixa (o topo dela colado no cabeçalho) e o fim da página
  function pontos() {
    var max = limite();
    var folga = cabecalho ? Math.max(0, cabecalho.getBoundingClientRect().bottom) : 0;
    return semCapas(function () {
      var y = window.pageYOffset;
      var lista = [max];
      secoes.forEach(function (s) {
        var p = Math.round(s.getBoundingClientRect().top + y - folga);
        lista.push(Math.min(max, Math.max(0, p)));
      });
      return lista;
    });
  }

  // parou no meio de uma troca (ou com o rodapé aparecendo)? aí quem manda é a pessoa
  function naTroca(y) {
    var lista = capas ? capas.trocas() : [];
    for (var i = 0; i < lista.length; i++) {
      if (y > lista[i][0] + 2 && y < lista[i][1] - 2) return true;
    }
    return false;
  }

  // o ponto mais perto à frente, no sentido em que a pessoa vinha rolando
  function alvo(y) {
    var alcance = window.innerHeight * ALCANCE;
    var melhor = null;
    var menor = Infinity;
    pontos().forEach(function (p) {
      var d = (p - y) * direcao;
      if (d >= 2 && d <= alcance && d < menor) {
        menor = d;
        melhor = p;
      }
    });
    return melhor;
  }

  function suave(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function parar() {
    if (!animando) return;
    animando = false;
    cancelAnimationFrame(quadro);
    raiz.style.scrollBehavior = "";
  }

  function deslizar(para) {
    var de = window.pageYOffset;
    var inicio = null;
    animando = true;
    // o CSS deixa a rolagem suave; aqui cada quadro precisa ir direto à posição
    raiz.style.scrollBehavior = "auto";
    quadro = requestAnimationFrame(function passo(agora) {
      if (!animando) return;
      if (inicio === null) inicio = agora;
      var t = Math.min(1, (agora - inicio) / DURACAO);
      window.scrollTo(0, Math.round(de + (para - de) * suave(t)));
      if (t < 1) quadro = requestAnimationFrame(passo);
      else parar();
    });
  }

  function encaixar() {
    if (!livre || tocando || animando) return;
    livre = false;
    if (reduzir && reduzir.matches) return;
    if (window.visualViewport && window.visualViewport.scale > 1.01) return; // com zoom de pinça, não mexe
    var y = posicao();
    if (naTroca(y)) return;
    var para = alvo(y);
    if (para !== null) deslizar(para);
  }

  function aguardar() {
    clearTimeout(relogio);
    relogio = setTimeout(encaixar, ESPERA);
  }

  window.addEventListener("scroll", function () {
    var y = posicao();
    if (!animando) {
      if (tocando) livre = true;
      if (y !== ultimaY) direcao = y > ultimaY ? 1 : -1;
      aguardar();
    }
    ultimaY = y;
  }, { passive: true });

  window.addEventListener("wheel", function (e) {
    parar();
    if (!e.ctrlKey) livre = true; // ctrl + roda é zoom
  }, { passive: true });

  window.addEventListener("touchstart", function () {
    parar();
    tocando = true;
  }, { passive: true });

  ["touchend", "touchcancel"].forEach(function (tipo) {
    window.addEventListener(tipo, function (e) {
      if (e.touches && e.touches.length) return; // ainda tem dedo na tela
      tocando = false;
      if (livre) aguardar();
    }, { passive: true });
  });

  // clique, toque em link ou tecla: a pessoa escolheu onde estar
  ["keydown", "mousedown", "click"].forEach(function (tipo) {
    window.addEventListener(tipo, function () {
      parar();
      livre = false;
    }, { passive: true });
  });
})();
