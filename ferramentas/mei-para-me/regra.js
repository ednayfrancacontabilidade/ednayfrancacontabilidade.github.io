/* Regras do simulador MEI → ME — lidas de conteudo/regras/ (Pages CMS).
   No Node (testes) a leitura é síncrona; no navegador o helper
   CARREGAR_REGRAS_MEI_PARA_ME() preenche REGRAS_MEI_PARA_ME antes da renderização. */
(function (root) {
  'use strict';

  var ARQUIVOS = ['mei-para-me-2026.json', 'mei-para-me-2027.json'];
  var CHAVE = 'REGRAS_MEI_PARA_ME';
  var BASE = '../../conteudo/regras/';

  if (typeof module !== 'undefined' && module.exports) {
    var fs = require('fs');
    var path = require('path');
    var pasta = path.join(__dirname, '..', '..', 'conteudo', 'regras');
    var regras = ARQUIVOS.map(function (arquivo) {
      return JSON.parse(fs.readFileSync(path.join(pasta, arquivo), 'utf8'));
    });
    root[CHAVE] = regras;
    module.exports[CHAVE] = regras;
    return;
  }

  root[CHAVE] = [];
  root.CARREGAR_REGRAS_MEI_PARA_ME = function () {
    return Promise.all(ARQUIVOS.map(function (arquivo) {
      return fetch(BASE + arquivo, { cache: 'no-cache' })
        .then(function (resposta) { return resposta.ok ? resposta.json() : null; })
        .catch(function () { return null; });
    })).then(function (lista) {
      root[CHAVE] = lista.filter(Boolean);
      return root[CHAVE];
    });
  };
})(typeof window !== 'undefined' ? window : globalThis);
