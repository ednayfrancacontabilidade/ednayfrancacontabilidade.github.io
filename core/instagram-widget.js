/* Ednay França Contabilidade — widget do Instagram.
   Lê conteudo/instagram.json (editável no Pages CMS). Sem inventar posts:
   se houver links de posts, usa o embed oficial do Instagram; se não houver,
   mostra apenas o convite para o perfil @ednayfrancacontabilidade. */
(function () {
  'use strict';

  var SCRIPT = document.currentScript && document.currentScript.src;
  var RAIZ = SCRIPT ? new URL('../', SCRIPT).pathname.replace(/core\/$/, '') : '/';
  var CAMINHO = RAIZ + 'conteudo/instagram.json';

  function escapar(texto) {
    return String(texto == null ? '' : texto)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function inicializar(dados) {
    var alvos = document.querySelectorAll('[data-instagram-widget]');
    if (!alvos.length) return;

    var usuario = dados.usuario || '@ednayfrancacontabilidade';
    var perfil = /^https?:\/\//.test(dados.perfil || '')
      ? dados.perfil : 'https://www.instagram.com/ednayfrancacontabilidade/';
    var titulo = dados.titulo || 'Acompanhe por aqui';
    var texto = dados.texto || 'Dicas, novidades e o dia a dia do escritório no Instagram.';
    /* Aceita https://www.instagram.com/p/CODIGO/ e
       https://www.instagram.com/usuario/p/CODIGO/ (formato salvo pelo CMS). */
    var posts = Array.isArray(dados.posts) ? dados.posts
      .filter(function (link) {
        return /^https:\/\/www\.instagram\.com\/(?:[A-Za-z0-9._]+\/)?(?:p|reel)\/[A-Za-z0-9_-]+\/?/.test(String(link || ''));
      })
      .slice(0, 4) : [];

    alvos.forEach(function (alvo) {
      var html = '<div class="insta-widget__topo">' +
        '<span class="insta-widget__icone" aria-hidden="true">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
        '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg></span>' +
        '<div><strong>' + escapar(usuario) + '</strong><span>' + escapar(titulo) + '</span></div>' +
        '<a class="insta-widget__perfil" href="' + escapar(perfil) + '" target="_blank" rel="noopener">Ver perfil ↗</a></div>' +
        '<p class="insta-widget__texto">' + escapar(texto) + '</p>';

      if (posts.length) {
        html += '<div class="insta-widget__posts">';
        posts.forEach(function (link) {
          html += '<blockquote class="instagram-media" data-instgrm-permalinks="' + escapar(link) + '" ' +
            'data-instgrm-version="14" style="margin:0">' +
            '<a href="' + escapar(link) + '" target="_blank" rel="noopener">Ver publicação no Instagram</a></blockquote>';
        });
        html += '</div>';
      } else {
        html += '<a class="botao botao--verde insta-widget__cta" href="' + escapar(perfil) +
          '" target="_blank" rel="noopener">Abrir ' + escapar(usuario) + ' no Instagram ↗</a>';
      }

      alvo.classList.add('insta-widget');
      alvo.innerHTML = html;
    });

    if (posts.length && !document.querySelector('script[src*="instagram.com/embed.js"]')) {
      var script = document.createElement('script');
      script.src = 'https://www.instagram.com/embed.js';
      script.async = true;
      document.body.appendChild(script);
    }
  }

  function padrao() {
    inicializar({
      usuario: '@ednayfrancacontabilidade',
      perfil: 'https://www.instagram.com/ednayfrancacontabilidade/',
      titulo: 'Acompanhe por aqui',
      texto: 'Dicas, novidades e o dia a dia do escritório no Instagram.',
      posts: []
    });
  }

  padrao();
  fetch(CAMINHO, { cache: 'no-cache' })
    .then(function (resposta) { return resposta.ok ? resposta.json() : null; })
    .then(function (dados) { if (dados) inicializar(dados); })
    .catch(function () { /* offline: mantém o convite padrão */ });
})();
