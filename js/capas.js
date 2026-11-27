/* Seções que se cobrem
   Em quatro passagens (topo → números, números → golpes, prints → "Desconfie quando" e
   "Se você caiu" → LGPD), a seção de cima para quando a pessoa chega no fim dela e a de
   baixo sobe por cima, escurecendo a de cima aos poucos. Nas passagens com fita, a fita
   vem presa na borda da seção nova. No fim da página, o rodapé aparece por baixo, como
   uma cortina. As fitas também inclinam um pouco conforme passam pela tela.

   Cuidados:
   - só liga sem "reduzir movimento"; uma seção mais baixa que a tela não fica presa,
     e o rodapé só fica por baixo se couber inteiro na tela;
   - nada some antes de ser lido: a seção só fica presa depois que o fim dela chegou
     ao pé da tela, e volta ao lugar dela assim que fica toda coberta (assim a busca
     do navegador e quem rola até ela pelo código acham tudo no lugar certo);
   - links com # e endereço com # para algo dentro de uma seção presa vão para o lugar
     certo; o foco do teclado nunca fica escondido embaixo da seção que cobre;
   - nada anda sozinho: o encaixe (js/encaixe.js) usa window.GolpeCapas para medir sem
     nada preso e para não agir no meio de uma troca. */
(function () {
  "use strict";

  var PRESAS = ["#inicio", "#numeros", "#prints", "#caiu"]; // as seções que ficam por baixo
  var ESCURO = 0.55;  // quanto a seção coberta escurece no fim da troca
  var GIRO = 1.5;     // graus que as fitas inclinam para cada lado

  var raiz = document.documentElement;
  var cabecalho = document.querySelector(".site-header");
  var rodape = document.querySelector(".site-footer");
  var reduzir = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var secoes = PRESAS.map(function (s) { return document.querySelector(s); }).filter(Boolean);
  var fitas = [].slice.call(document.querySelectorAll(".tapes"));
  var ligado = false;
  var quadro = 0;
  var medida = "";

  function folga() { return cabecalho ? Math.max(0, cabecalho.getBoundingClientRect().bottom) : 0; }
  // altura da tela sem a barra do navegador do celular (não muda quando a barra some)
  function tela() { return raiz.clientHeight; }
  function limite() { return Math.max(0, raiz.scrollHeight - window.innerHeight); }

  // mede como se nada estivesse preso; tira e devolve as classes na mesma tarefa, sem piscar
  function semCapas(medir) {
    var capas = raiz.classList.contains("capas");
    var cortina = raiz.classList.contains("cortina");
    if (!capas && !cortina) return medir();
    raiz.classList.remove("capas", "cortina");
    try { return medir(); } finally {
      if (capas) raiz.classList.add("capas");
      if (cortina) raiz.classList.add("cortina");
    }
  }

  // a seção que cobre a de baixo (depois da fita, se houver)
  function secaoQueCobre(s) {
    var e = s.nextElementSibling;
    while (e && e.tagName !== "SECTION") e = e.nextElementSibling;
    return e;
  }

  function medir() {
    if (!ligado) return;
    var h = tela(), f = folga();
    secoes.forEach(function (s) {
      var alta = s.offsetHeight >= h - f;
      s.classList.toggle("capa", alta);
      if (alta) s.style.setProperty("--fixa", Math.round(Math.min(f, h - s.offsetHeight)) + "px");
      else s.style.removeProperty("--fixa");
    });
    // até onde cada seção fica presa: quando a de baixo termina de cobrir
    semCapas(function () {
      var y = window.pageYOffset;
      secoes.forEach(function (s) {
        var nova = secaoQueCobre(s);
        s.fimDaTroca = nova ? nova.getBoundingClientRect().top + y - f : Infinity;
      });
    });
    raiz.classList.toggle("cortina", !!rodape && rodape.offsetHeight <= h - f);
    pintar();
  }

  // só mexe no estilo quando o valor muda: trocar uma variável refaz o estilo da seção inteira
  function definir(el, nome, valor) {
    if (el.style.getPropertyValue(nome) === valor) return;
    el.style.setProperty(nome, valor);
  }

  function pintar() {
    quadro = 0;
    if (!ligado) return;
    var h = tela(), f = folga(), y = window.pageYOffset;
    secoes.forEach(function (s) {
      if (!s.classList.contains("capa")) { s.style.removeProperty("--escuro"); return; }
      // toda coberta: volta para o lugar dela na página (por baixo de tudo, ninguém vê a troca)
      var passou = y > s.fimDaTroca + 1;
      s.classList.toggle("passou", passou);
      if (passou) return;
      var proximo = s.nextElementSibling;
      var topo = proximo ? proximo.getBoundingClientRect().top : h;
      var p = Math.max(0, Math.min(1, (h - topo) / Math.max(1, h - f)));
      definir(s, "--escuro", (ESCURO * p).toFixed(3));
    });
    fitas.forEach(function (c) {
      var q = c.getBoundingClientRect();
      if (q.bottom < -100 || q.top > h + 100) return;
      var meio = Math.max(0, Math.min(1, (q.top + q.height / 2) / h));
      definir(c, "--giro", ((meio - 0.5) * 2 * GIRO).toFixed(2) + "deg");
    });
  }

  function agendar() {
    if (!quadro) quadro = requestAnimationFrame(pintar);
  }

  function ligar() {
    ligado = !(reduzir && reduzir.matches) && secoes.length > 0;
    raiz.classList.toggle("capas", ligado);
    if (ligado) { medir(); return; }
    raiz.classList.remove("cortina");
    secoes.forEach(function (s) {
      s.classList.remove("capa", "passou");
      ["--fixa", "--escuro"].forEach(function (v) { s.style.removeProperty(v); });
    });
    fitas.forEach(function (c) { c.style.removeProperty("--giro"); });
  }

  // trechos da rolagem em que uma seção está cobrindo a outra: [começo, fim]
  function trocas() {
    if (!ligado) return [];
    var h = tela(), f = folga(), max = limite();
    var cortina = raiz.classList.contains("cortina");
    return semCapas(function () {
      var y = window.pageYOffset, lista = [];
      secoes.forEach(function (s) {
        var nova = secaoQueCobre(s);
        if (!s.classList.contains("capa") || !nova) return;
        var comeco = s.nextElementSibling.getBoundingClientRect().top + y - h;
        var fim = nova.getBoundingClientRect().top + y - f;
        lista.push([Math.max(0, Math.round(comeco)), Math.min(max, Math.round(fim))]);
      });
      if (cortina) lista.push([Math.max(0, Math.round(max - rodape.offsetHeight)), Math.round(max)]);
      return lista;
    });
  }

  // posição de um elemento na página como se nada estivesse preso
  function topoNoFluxo(el) {
    return semCapas(function () { return el.getBoundingClientRect().top + window.pageYOffset; });
  }

  // navegador antigo não conhece behavior "instant": aí rola do jeito padrão
  function rolar(y, suave) {
    try { window.scrollTo({ top: y, behavior: suave ? "smooth" : "instant" }); }
    catch (e) { window.scrollTo(0, y); }
  }

  function alvoPreso(hash) {
    if (!ligado || !hash || hash.length < 2) return null;
    var alvo = null;
    try { alvo = document.getElementById(decodeURIComponent(hash.slice(1))); } catch (e) { return null; }
    return alvo && alvo.closest(".capa") ? alvo : null;
  }

  function irPara(alvo, suave) {
    var margem = parseFloat(getComputedStyle(raiz).scrollPaddingTop) || 0;
    var y = Math.max(0, Math.round(topoNoFluxo(alvo) - margem));
    rolar(y, suave);
  }

  // o ponto do meio do elemento aparece de verdade, sem nada por cima?
  function visivel(el) {
    var q = el.getBoundingClientRect();
    var x = q.left + Math.min(q.width / 2, 24), y = q.top + q.height / 2;
    if (y < folga() || y > tela() || x < 0 || x > raiz.clientWidth) return false;
    var e = document.elementFromPoint(x, y);
    return !!e && (e === el || el.contains(e));
  }

  // link com # para dentro de uma seção presa: o navegador mediria a seção onde ela está
  // presa; aqui vamos para onde ela fica de verdade na página
  window.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var link = e.target.closest && e.target.closest('a[href^="#"]');
    if (!link) return;
    var hash = link.getAttribute("href");
    var alvo = alvoPreso(hash);
    if (!alvo) return;
    e.preventDefault();
    if (location.hash !== hash) history.pushState(null, "", hash);
    irPara(alvo, !(reduzir && reduzir.matches));
  });

  window.addEventListener("hashchange", function () {
    var alvo = alvoPreso(location.hash);
    if (alvo) irPara(alvo, false);
  });

  // foco do teclado num elemento coberto: volta a página até ele aparecer
  document.addEventListener("focusin", function (e) {
    if (!ligado) return;
    var el = e.target;
    var secao = el.closest && el.closest(".capa");
    if (!secao) return;
    requestAnimationFrame(function () {
      if (document.activeElement !== el || visivel(el)) return;
      var q = semCapas(function () {
        var y = window.pageYOffset;
        return { topo: el.getBoundingClientRect().top + y, fim: secao.getBoundingClientRect().bottom + y };
      });
      var para = Math.min(q.fim - tela(), q.topo - folga() - 24);
      rolar(Math.max(0, Math.round(para)), false);
    });
  });

  window.addEventListener("scroll", agendar, { passive: true });
  window.addEventListener("resize", function () {
    var agora = raiz.clientWidth + "x" + tela();
    if (agora === medida) return;
    medida = agora;
    medir();
  });
  if (window.ResizeObserver) {
    // qualquer seção que muda de altura (imagem que carrega, o teste do topo) muda as contas
    var observador = new ResizeObserver(function () { if (ligado) requestAnimationFrame(medir); });
    [document.querySelector("main"), rodape].forEach(function (el) { if (el) observador.observe(el); });
  }
  if (reduzir) {
    if (reduzir.addEventListener) reduzir.addEventListener("change", ligar);
    else if (reduzir.addListener) reduzir.addListener(ligar);
  }

  window.GolpeCapas = {
    ligado: function () { return ligado; },
    semCapas: semCapas,
    trocas: trocas
  };

  medida = raiz.clientWidth + "x" + tela();
  ligar();
})();
