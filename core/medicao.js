/* Ednay França Contabilidade — medição leve de eventos (conteudo/medicao.json).
   Nada é carregado nem registrado enquanto 'ativo' não for true e o ID público
   não for fornecido pela Ednay. Nenhum dado pessoal ou texto de mensagem é enviado. */
(function () {
  'use strict';

  var SRC = document.currentScript && document.currentScript.src;
  var RAIZ = SRC ? new URL('../', SRC).href : '/';
  var fila = [];
  var configurado = false;

  function enviar(nome, dados) {
    if (!configurado) {
      fila.push([nome, dados]);
      return;
    }
    if (window.EFCMetricaProvedor === 'goatcounter' && window.goatcounter && window.goatcounter.count) {
      window.goatcounter.count({ path: 'evento:' + nome + (dados && dados.origem ? '/' + dados.origem : '') });
    } else if (window.EFCMetricaProvedor === 'umami' && window.umami && window.umami.track) {
      window.umami.track(nome, dados || {});
    }
  }

  function injetar(dados) {
    var id = String(dados.id_publico || '').trim();
    if (dados.provedor === 'goatcounter' && /^[a-z0-9-]+$/i.test(id)) {
      window.EFCMetricaProvedor = 'goatcounter';
      var s1 = document.createElement('script');
      s1.async = true;
      s1.dataset.goatcounter = 'https://' + id.toLowerCase() + '.goatcounter.com/count';
      s1.src = 'https://gc.zgo.at/count.js';
      s1.onload = function () { configurado = true; fila.forEach(function (f) { enviar(f[0], f[1]); }); fila = []; };
      document.head.appendChild(s1);
    } else if (dados.provedor === 'umami' && /^[a-z0-9-]+$/i.test(id)) {
      window.EFCMetricaProvedor = 'umami';
      var s2 = document.createElement('script');
      s2.async = true;
      s2.dataset.websiteId = id;
      s2.src = String(dados.script_url || '').startsWith('https://') ? dados.script_url : '/script.js';
      s2.onload = function () { configurado = true; fila.forEach(function (f) { enviar(f[0], f[1]); }); fila = []; };
      document.head.appendChild(s2);
    }
  }

  function origemDoLink(a) {
    return a.getAttribute('data-ed-mensagem') || a.getAttribute('data-origem') || 'pagina';
  }

  function ligarEventos(dados) {
    var ev = dados.eventos || {};
    if (ev.whatsapp_clique !== false) {
      document.querySelectorAll('a[href^="https://wa.me/"], a[href^="https://api.whatsapp.com/"]').forEach(function (a) {
        a.addEventListener('click', function () {
          enviar('whatsapp_clique', { origem: origemDoLink(a), pagina: location.pathname });
        });
      });
    }
    if (ev.ferramenta_usada !== false) {
      var m = location.pathname.match(/^\/ferramentas\/([^/]+)\//);
      if (m) enviar('ferramenta_usada', { ferramenta: m[1] });
    }
    if (ev.rolagem !== false) {
      var marcou50 = false;
      var marcou90 = false;
      window.addEventListener('scroll', function () {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        if (max <= 0) return;
        var pct = Math.round((window.scrollY / max) * 100);
        if (!marcou50 && pct >= 50) { marcou50 = true; enviar('rolagem_50', { pagina: location.pathname }); }
        if (!marcou90 && pct >= 90) { marcou90 = true; enviar('rolagem_90', { pagina: location.pathname }); }
      }, { passive: true });
    }
  }

  window.EFCMetrica = { evento: enviar };

  fetch(RAIZ + 'conteudo/medicao.json', { cache: 'no-cache' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (dados) {
      if (!dados || !dados.ativo) return;
      injetar(dados);
      ligarEventos(dados);
    })
    .catch(function () { /* sem medição */ });
})();
