/* Números da seção em preto
   - Contador: em média, 24 milhões de pessoas caem em golpe com Pix ou boleto por ano no
     Brasil (Fórum Brasileiro de Segurança Pública), uma a cada 1,3 segundo. Ele mostra
     quantas, em média, desde que a página foi aberta.
   - Plaquinhas de aeroporto: 28% e 27% giram quando a seção chega na tela; no contador,
     só vira a plaquinha do dígito que mudou.
   O número de verdade continua no texto (para leitor de tela e para copiar); as
   plaquinhas são só o desenho. Com "reduzir movimento", elas não giram nem viram. */
(function () {
  "use strict";

  var POR_SEGUNDO = 24000000 / (365 * 24 * 60 * 60);
  var GIRO_MS = 70;   // intervalo entre os dígitos que passam enquanto a plaquinha gira
  var reduzir = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var formato = window.Intl && Intl.NumberFormat ? new Intl.NumberFormat("pt-BR") : null;

  function ehPlaca(ch) { return /[0-9%]/.test(ch); }

  function novaPlaca(ch) {
    var s = document.createElement("span");
    s.className = ehPlaca(ch) ? "placa" : "placa-sep";
    if (ehPlaca(ch)) s.dataset.valor = ch;
    s.textContent = ch;
    return s;
  }

  function virar(p) {
    if (reduzir) return;
    p.classList.remove("vira");
    void p.offsetWidth; // recomeça a animação
    p.classList.add("vira");
  }

  // desenha o texto em plaquinhas; com o mesmo formato, só troca (e vira) as que mudaram
  function mostrar(caixa, texto) {
    var atuais = caixa.children;
    var mesmoFormato = atuais.length === texto.length && texto.split("").every(function (ch, i) {
      return ehPlaca(ch) === atuais[i].classList.contains("placa");
    });
    if (!mesmoFormato) {
      caixa.textContent = "";
      texto.split("").forEach(function (ch) { caixa.appendChild(novaPlaca(ch)); });
      return;
    }
    texto.split("").forEach(function (ch, i) {
      var p = atuais[i];
      if ((p.dataset.valor || p.textContent) === ch) return;
      p.textContent = ch;
      if (ehPlaca(ch)) {
        p.dataset.valor = ch;
        virar(p);
      }
    });
  }

  // a plaquinha passa por alguns dígitos antes de parar no valor certo
  function girar(caixa) {
    [].forEach.call(caixa.querySelectorAll(".placa"), function (p, i) {
      var final = p.dataset.valor;
      var voltas = 5 + i * 3;
      var relogio = setInterval(function () {
        voltas -= 1;
        if (voltas <= 0) {
          clearInterval(relogio);
          p.textContent = final;
          virar(p);
          return;
        }
        p.textContent = String(Math.floor(Math.random() * 10));
      }, GIRO_MS);
    });
  }

  function caixaDePlacas() {
    var caixa = document.createElement("span");
    caixa.className = "placas";
    caixa.setAttribute("aria-hidden", "true");
    return caixa;
  }

  // 28% e 27%: o texto vai para um span só para leitor de tela; ao lado, as plaquinhas
  var fixas = [];
  [].forEach.call(document.querySelectorAll("#numeros .stat-num"), function (num) {
    if (num.querySelector("#contador")) return;
    var no = [].filter.call(num.childNodes, function (c) { return c.nodeType === 3 && c.textContent.trim(); })[0];
    if (!no) return;
    var texto = no.textContent.trim();
    var falado = document.createElement("span");
    falado.className = "sr-only";
    falado.textContent = texto;
    var caixa = caixaDePlacas();
    num.replaceChild(falado, no);
    num.insertBefore(caixa, falado.nextSibling);
    mostrar(caixa, texto);
    fixas.push(caixa);
  });

  if (fixas.length && !reduzir && "IntersectionObserver" in window) {
    var observador = new IntersectionObserver(function (itens) {
      if (!itens.some(function (i) { return i.isIntersecting; })) return;
      observador.disconnect();
      fixas.forEach(girar);
    }, { rootMargin: "0px 0px -15% 0px" });
    observador.observe(fixas[0].closest(".stats") || fixas[0]);
  }

  // contador ao vivo
  var el = document.getElementById("contador");
  if (!el) return;
  var placasDoContador = caixaDePlacas();
  el.parentNode.insertBefore(placasDoContador, el.nextSibling);
  el.classList.add("sr-only");

  var inicio = Date.now();
  var ultimo = -1;

  function atualizar() {
    var n = Math.floor((Date.now() - inicio) / 1000 * POR_SEGUNDO);
    if (n === ultimo) return;
    ultimo = n;
    var texto = formato ? formato.format(n) : String(n);
    el.textContent = texto;
    mostrar(placasDoContador, texto);
  }

  atualizar();
  setInterval(atualizar, 500);
})();
