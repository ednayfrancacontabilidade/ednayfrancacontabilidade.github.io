/* Ednay França Contabilidade — Fase 1 do Pages CMS.
   Consome conteudo/{escritorio,aviso,mensagens,menu,faq}.json e aplica ao site
   sem inventar dados: campos vazios não alteram o HTML publicado. */
(function (global) {
  'use strict';

  var SRC = document.currentScript && document.currentScript.src;
  var RAIZ = SRC ? new URL('../', SRC).href : '/';
  var CHAVE_AVISO = 'ednay:aviso-cms:';

  function txt(v) { return String(v == null ? '' : v); }
  function hojeIso() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function carregar(nome) {
    return fetch(RAIZ + 'conteudo/' + nome + '.json', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; });
  }

  function aplicarEscritorio(d) {
    if (!d) return;
    ['cnpj', 'instagram', 'endereco', 'nome'].forEach(function (campo) {
      var valor = txt(d[campo]).trim();
      if (!valor) return;
      document.querySelectorAll('[data-escritorio="' + campo + '"]').forEach(function (el) {
        el.textContent = valor;
      });
    });

    var crc = txt(d.crc).trim();
    var cat = txt(d.categoria_crc).trim();
    document.querySelectorAll('[data-escritorio-crc]').forEach(function (slot) {
      slot.textContent = crc ? (cat ? crc + ' · ' + cat : crc) : '';
      slot.hidden = !crc;
    });

    var num = txt(d.whatsapp).replace(/\D/g, '');
    if (num.length >= 11) {
      document.querySelectorAll('[data-escritorio-whatsapp], [data-ed-mensagem]').forEach(function (a) {
        var href = String(a.getAttribute('href') || '');
        var parte = href.match(/\?text=.*$/);
        a.setAttribute('href', 'https://wa.me/' + num + (parte ? parte[0] : ''));
      });
    }
  }

  function aplicarAviso(d) {
    if (!d || !d.ativo || !txt(d.texto).trim()) return;
    var hoje = hojeIso();
    if (d.inicio && hoje < d.inicio) return;
    if (d.fim && hoje > d.fim) return;
    try { if (sessionStorage.getItem(CHAVE_AVISO + d.texto) === '1') return; } catch (e) { /* modo privado */ }
    if (document.querySelector('.faixa-aviso-cms')) return;

    var faixa = document.createElement('div');
    faixa.className = 'faixa-aviso-cms';
    faixa.setAttribute('role', 'note');
    var linha = document.createElement('div');
    linha.className = 'container faixa-aviso-cms__linha';
    var span = document.createElement('span');
    span.textContent = txt(d.texto);
    linha.appendChild(span);
    if (/^https?:\/\//.test(txt(d.link))) {
      var a = document.createElement('a');
      a.href = txt(d.link);
      a.textContent = 'Ver mais →';
      linha.appendChild(a);
    }
    var fechar = document.createElement('button');
    fechar.type = 'button';
    fechar.className = 'faixa-aviso-cms__fechar';
    fechar.setAttribute('aria-label', 'Fechar aviso');
    fechar.textContent = '×';
    fechar.addEventListener('click', function () {
      try { sessionStorage.setItem(CHAVE_AVISO + d.texto, '1'); } catch (e) { /* modo privado */ }
      faixa.remove();
    });
    linha.appendChild(fechar);
    faixa.appendChild(linha);
    document.body.insertBefore(faixa, document.body.firstChild);
  }

  function aplicarMensagens(d) {
    if (!d || !Array.isArray(d.itens)) return;
    var mapa = {};
    d.itens.forEach(function (item) { if (item && item.chave) mapa[item.chave] = txt(item.texto); });
    document.querySelectorAll('[data-ed-mensagem]').forEach(function (a) {
      var msg = mapa[a.getAttribute('data-ed-mensagem')];
      if (!msg) return;
      var atual = String(a.getAttribute('href') || '');
      var m = atual.match(/^https:\/\/wa\.me\/(\d+)/);
      var num = m ? m[1] : '5581984474821';
      a.setAttribute('href', 'https://wa.me/' + num + '?text=' + encodeURIComponent(msg));
    });
  }

  function aplicarMenu(d) {
    if (!d || !Array.isArray(d.itens)) return;
    d.itens.forEach(function (item) {
      if (!item || !item.chave) return;
      document.querySelectorAll('[data-menu-item="' + item.chave + '"]').forEach(function (a) {
        if (item.rotulo) a.textContent = item.rotulo;
        if (item.visivel === false) a.hidden = true;
        else if (item.visivel === true) a.hidden = false;
      });
    });
  }

  function aplicarFaq(d) {
    var alvo = document.querySelector('[data-faq-cms]');
    if (!alvo || !d || !Array.isArray(d.itens)) return;
    var itens = d.itens.filter(function (i) { return i && i.ativo !== false && i.pergunta && i.resposta; });
    if (!itens.length) return;
    if (d.titulo) {
      var titulo = alvo.querySelector('h2');
      if (titulo) titulo.textContent = d.titulo;
    }
    var lista = alvo.querySelector('.faq-cms__lista') || document.createElement('div');
    lista.className = 'faq-cms__lista';
    lista.textContent = '';
    itens.forEach(function (item) {
      var detalhe = document.createElement('details');
      var sumario = document.createElement('summary');
      sumario.textContent = item.pergunta;
      if (item.categoria) sumario.appendChild(Object.assign(document.createElement('small'), { className: 'faq-cms__categoria', textContent: item.categoria }));
      var corpo = document.createElement('p');
      corpo.textContent = item.resposta;
      detalhe.appendChild(sumario);
      detalhe.appendChild(corpo);
      detalhe.addEventListener('toggle', function () {
        if (!detalhe.open) return;
        lista.querySelectorAll('details[open]').forEach(function (outra) {
          if (outra !== detalhe) outra.open = false;
        });
      });
      lista.appendChild(detalhe);
    });
    alvo.appendChild(lista);
    alvo.hidden = false;
    alvo.classList.add('faq-cms--ativo');
  }

  function iniciar() {
    Promise.all([carregar('escritorio'), carregar('aviso'), carregar('mensagens'), carregar('menu'), carregar('faq')])
      .then(function (dados) {
        aplicarEscritorio(dados[0]);
        aplicarAviso(dados[1]);
        aplicarMensagens(dados[2]);
        aplicarMenu(dados[3]);
        aplicarFaq(dados[4]);
      });
  }

  global.EFCCmsFase1 = { iniciar: iniciar };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})(window);
