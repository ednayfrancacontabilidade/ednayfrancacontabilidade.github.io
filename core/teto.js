/* Ednay França Contabilidade — aviso de teto/pauta quente (conteudo/teto.json).
   Só aparece quando ativo e com texto preenchido pela Ednay no Pages CMS. */
(function () {
  'use strict';

  var SRC = document.currentScript && document.currentScript.src;
  var RAIZ = SRC ? new URL('../', SRC).href : '/';

  function escapar(texto) {
    return String(texto == null ? '' : texto)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function aplicar(dados) {
    var alvo = document.querySelector('[data-teto-aviso]');
    if (!alvo) return;
    if (!dados || !dados.ativo || !String(dados.texto || '').trim()) {
      alvo.hidden = true;
      alvo.textContent = '';
      return;
    }
    var caixa = document.createElement('div');
    caixa.className = 'aviso aviso--ouro teto-aviso';
    caixa.setAttribute('role', 'note');
    var span = document.createElement('span');
    span.appendChild(document.createTextNode(String(dados.texto)));
    if (dados.prazo) span.appendChild(document.createTextNode(' Prazo: ' + dados.prazo + '.'));
    caixa.appendChild(span);
    if (/^https?:\/\//.test(String(dados.fonte || ''))) {
      var a = document.createElement('a');
      a.href = dados.fonte;
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = 'Fonte oficial ↗';
      caixa.appendChild(document.createTextNode(' '));
      caixa.appendChild(a);
    }
    alvo.textContent = '';
    alvo.appendChild(caixa);
    alvo.hidden = false;
  }

  fetch(RAIZ + 'conteudo/teto.json', { cache: 'no-cache' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(aplicar)
    .catch(function () { /* sem aviso */ });
})();
