/* Ednay França Contabilidade - aplica o conteúdo editável das páginas.
   Cada página indica o próprio JSON em <body data-conteudo="conteudo/x.json">.
   Os textos atuais do HTML continuam valendo quando o JSON não carrega. */

(function () {
  'use strict';

  var caminho = document.body.getAttribute('data-conteudo');
  var alvos = document.querySelectorAll('[data-ed]');
  if (!caminho || !alvos.length) return;

  function valorEm(dados, chave) {
    return String(chave || '').split('.').reduce(function (atual, parte) {
      if (atual == null) return undefined;
      return atual[parte];
    }, dados);
  }

  fetch(caminho, { cache: 'no-cache' })
    .then(function (resposta) { return resposta.ok ? resposta.json() : null; })
    .then(function (dados) {
      if (!dados) return;
      alvos.forEach(function (elemento) {
        var valor = valorEm(dados, elemento.getAttribute('data-ed'));
        if (valor == null || valor === '') return;
        var atributo = elemento.getAttribute('data-ed-atributo');
        if (atributo) elemento.setAttribute(atributo, String(valor));
        else elemento.textContent = String(valor);
      });
    })
    .catch(function () { /* offline ou sem o arquivo: mantém o HTML atual */ });
})();
