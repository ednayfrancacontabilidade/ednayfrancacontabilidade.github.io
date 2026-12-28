/* Site institucional EFC — Elminho Contaí em looping (Lottie) na marca do cabeçalho.
   Substitui o selo "EF" pelo mesmo Elminho animado do EFCIX, mantendo o
   quadrado verde e os 6 estados disponíveis para reações futuras. */
(function (global) {
  'use strict';

  if (global.EFCElminho) return;

  var SRC = document.currentScript && document.currentScript.src;
  var BASE = SRC ? new URL('vendor/', SRC).href : '/core/vendor/';

  var CAMINHOS = {
    idle: BASE + 'elminho-idle-v4.json',
    carregando: BASE + 'elminho-carregando-v4.json',
    pensando: BASE + 'elminho-pensando-v4.json',
    sucesso: BASE + 'elminho-sucesso-v4.json',
    erro: BASE + 'elminho-erro-v4.json',
    comemorando: BASE + 'elminho-comemorando-v4.json'
  };
  var LOTTIE_URL = BASE + 'lottie.min.js';
  var PRIORIDADE = { idle: 0, pensando: 1, carregando: 2, sucesso: 3, erro: 4, comemorando: 5 };
  var LIMITE_CARREGANDO = 1800;
  var SELETOR = '[data-elminho-lottie]';

  var dados = new Map();
  var motor = null;
  var instancias = new Map();
  var estadoAtual = 'idle';
  var timerReacao = null;
  var carregandoAte = 0;

  function parar(container) {
    var anterior = instancias.get(container);
    if (anterior) {
      try { anterior.destroy(); } catch (e) { /* ignora */ }
      instancias.delete(container);
    }
    Array.prototype.slice.call(container.children).forEach(function (filho) {
      if (filho.tagName && filho.tagName.toLowerCase() === 'svg') filho.remove();
    });
    container.classList.remove('elminho--animado');
  }

  function criarAnimacao(container, estado) {
    var alvo = CAMINHOS[estado] ? estado : 'idle';
    var json = dados.get(alvo);
    if (!global.lottie || !json || !global.lottie.loadAnimation) {
      parar(container);
      return;
    }
    parar(container);
    var anim = global.lottie.loadAnimation({
      container: container,
      renderer: 'svg',
      loop: true,
      autoplay: true,
      animationData: JSON.parse(JSON.stringify(json))
    });
    instancias.set(container, { anim: anim, estado: alvo });
    if (anim.addEventListener) {
      anim.addEventListener('DOMLoaded', function () {
        if (container.querySelector('svg')) container.classList.add('elminho--animado');
      });
    } else {
      container.classList.add('elminho--animado');
    }
  }

  function carregarMotor() {
    if (motor) return motor;
    if (global.lottie && global.lottie.loadAnimation) {
      motor = Promise.resolve();
      return motor;
    }
    motor = new Promise(function (resolve) {
      var script = document.createElement('script');
      script.src = LOTTIE_URL;
      script.onload = resolve;
      script.onerror = resolve;
      document.head.appendChild(script);
    });
    return motor;
  }

  function carregarJson(estado) {
    if (dados.has(estado)) return Promise.resolve(dados.get(estado));
    return fetch(CAMINHOS[estado])
      .then(function (resposta) { return resposta.ok ? resposta.json() : null; })
      .then(function (conteudo) { dados.set(estado, conteudo); return conteudo; })
      .catch(function () { dados.set(estado, null); return null; });
  }

  function containers(root) {
    var escopo = root === document || !root ? document : root;
    return Array.prototype.slice.call(escopo.querySelectorAll(SELETOR));
  }

  function sincronizar(root) {
    var lista = containers(root);
    if (!lista.length || !global.lottie) return;
    lista.forEach(function (container) {
      if (!container.isConnected) return;
      var reg = instancias.get(container);
      if (reg && reg.estado === estadoAtual && container.querySelector('svg')) return;
      if (dados.has(estadoAtual)) criarAnimacao(container, estadoAtual);
    });
  }

  function montarTodos(root) {
    if (!containers(root).length) return;
    Promise.all([carregarMotor(), carregarJson(estadoAtual)]).then(function () {
      sincronizar(root);
    });
  }

  function limparTimer() {
    clearTimeout(timerReacao);
    timerReacao = null;
    carregandoAte = 0;
  }

  function agendarRetorno(estado, ms) {
    var limite = estado === 'carregando'
      ? (carregandoAte || (carregandoAte = Date.now() + LIMITE_CARREGANDO))
      : Date.now() + ms;
    timerReacao = setTimeout(function () {
      limparTimer();
      estadoAtual = 'idle';
      sincronizar();
    }, Math.max(50, limite - Date.now()));
  }

  function reagir(estado, ms) {
    if (!CAMINHOS[estado]) return;
    if ((PRIORIDADE[estado] || 0) < (PRIORIDADE[estadoAtual] || 0)) return;
    if (estado === 'carregando' && estadoAtual === 'carregando') return;
    limparTimer();
    estadoAtual = estado;
    if (estado === 'carregando') carregandoAte = Date.now() + LIMITE_CARREGANDO;
    carregarJson(estado).then(function () {
      if (estadoAtual !== estado) return;
      sincronizar();
      if (!['idle', 'pensando'].includes(estado)) agendarRetorno(estado, ms || 2200);
    });
  }

  function substituirSelo() {
    document.querySelectorAll('.marca .marca__selo').forEach(function (selo) {
      if (selo.hasAttribute('data-elminho-lottie')) return;
      selo.classList.add('marca__elminho', 'elminho-lottie');
      selo.setAttribute('data-elminho-lottie', '');
      selo.setAttribute('aria-hidden', 'true');
      selo.textContent = '';
    });
  }

  function iniciar() {
    substituirSelo();
    montarTodos(document);
  }

  global.EFCElminho = {
    montarTodos: montarTodos,
    reagir: reagir,
    estado: function () { return estadoAtual; },
    CAMINHOS: function () { return Object.assign({}, CAMINHOS); }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})(window);
