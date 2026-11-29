(function () {
  var C = window.CONTEUDO_ACADEMIA;
  var CHAVE = 'efc:academia:progresso';
  var visaoEl = document.getElementById('visao');
  var hudEl = document.getElementById('hud');
  var alvoBusca = null;
  var buscaAberta = false;
  var resultadoSelecionado = -1;

  var ORDEM = [];
  C.modulos.forEach(function (m) {
    for (var n = 1; n <= m.total; n++) ORDEM.push(m.id + '-L' + n);
  });

  function vazio() { return { xp: 0, sequencia: 0, ultimaAtividade: null, modoLivre: false, licoes: {} }; }

  function carregar() {
    try {
      var p = JSON.parse(localStorage.getItem(CHAVE));
      if (!p || typeof p !== 'object') return vazio();
      p.licoes = p.licoes || {};
      p.xp = p.xp || 0;
      p.sequencia = p.sequencia || 0;
      p.modoLivre = !!p.modoLivre;
      return p;
    } catch (e) { return vazio(); }
  }

  function salvar(p) { try { localStorage.setItem(CHAVE, JSON.stringify(p)); } catch (e) {} }

  var MAPA = { 'á':'a','à':'a','â':'a','ã':'a','ä':'a','é':'e','ê':'e','í':'i','ó':'o','ô':'o','õ':'o','ö':'o','ú':'u','ü':'u','ç':'c' };
  function normalizar(s) {
    return String(s || '').toLowerCase().replace(/[áàâãäéêíóôõöúüç]/g, function (ch) { return MAPA[ch] || ch; });
  }

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function chipsHtml(partes) {
    return partes.map(function (p, i) {
      return '<button type="button" class="chip-caminho' + (i === 0 ? ' chip-caminho--primeiro' : '') + '" data-copia="' + esc(partes.join(' > ')) + '">' + esc(p) + '</button>';
    }).join('<span class="chip-seta" aria-hidden="true">›</span>');
  }

  function inline(s) {
    var out = esc(s);
    out = out.replace(/`([^`]+)`/g, function (_, code) {
      if (/&gt;/.test(code)) return chipsHtml(code.split(/\s*&gt;\s*/));
      return '<code class="codigo-inline">' + code + '</code>';
    });
    out = out.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    return out;
  }

  function nivel(xp) {
    var niveis = C.config.niveis;
    var atual = niveis[0];
    var proximo = null;
    for (var i = 0; i < niveis.length; i++) {
      if (xp >= niveis[i].xp) atual = niveis[i];
      else { proximo = niveis[i]; break; }
    }
    var pct = proximo ? Math.min(100, Math.round((xp - atual.xp) / (proximo.xp - atual.xp) * 100)) : 100;
    return { nome: atual.nome, proximo: proximo, pct: pct };
  }

  function toast(texto) {
    var el = document.createElement('div');
    el.className = 'academia-toast';
    el.textContent = texto;
    document.body.appendChild(el);
    setTimeout(function () { el.classList.add('academia-toast--saindo'); }, 2200);
    setTimeout(function () { el.remove(); }, 2600);
  }

  function registrarAtividade(p) {
    var hoje = new Date().toISOString().slice(0, 10);
    if (p.ultimaAtividade === hoje) return;
    var ontem = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    p.sequencia = (p.ultimaAtividade === ontem) ? p.sequencia + 1 : 1;
    p.ultimaAtividade = hoje;
  }

  function ganharXp(quantidade, motivo) {
    var p = carregar();
    p.xp += quantidade;
    registrarAtividade(p);
    salvar(p);
    toast('+' + quantidade + ' XP · ' + motivo);
    atualizarHud();
  }

  function atualizarHud() {
    var p = carregar();
    var nv = nivel(p.xp);
    hudEl.innerHTML =
      '<span class="hud__item">⚡ ' + p.xp + ' XP</span>' +
      '<span class="hud__item hud__nivel">' + nv.nome + (nv.proximo ? '' : ' · nível máximo') + '</span>' +
      '<span class="hud__item">🔥 sequência: ' + p.sequencia + '</span>' +
      '<div class="barra hud__barra"><div class="barra__fill" style="width:' + nv.pct + '%"></div></div>' +
      '<a class="botao botao--discreto" href="#/perfil">Perfil</a>' +
      '<button type="button" class="botao botao--ouro" id="btn-busca">Buscar <span class="kbd">Shift</span></button>';
    document.getElementById('btn-busca').addEventListener('click', abrirBusca);
  }

  function liberada(id, p) {
    if (p.modoLivre) return true;
    var pos = ORDEM.indexOf(id);
    if (pos <= 0) return true;
    var anterior = ORDEM[pos - 1];
    return !!(p.licoes[anterior] && p.licoes[anterior].concluida);
  }

  function renderBloco(b) {
    var selo = b.seloPreco ? '<span class="selo-breve">💲 Conferir com o Hubstrom</span>' : '';
    if (b.tipo === 'caminho') {
      return '<div class="caixa caixa--caminho"><span class="caixa__rotulo">Caminho</span>' + chipsHtml(b.chips) +
        (b.nota ? '<span class="caixa__nota">' + inline(b.nota) + '</span>' : '') + '</div>';
    }
    if (b.tipo === 'passos') {
      return '<div class="licao__bloco"><p class="licao__p">' + inline(b.rotulo || 'Passo a passo') + '</p>' +
        (b.texto ? '<p class="licao__p">' + inline(b.texto) + '</p>' : '') +
        '<ol class="licao__passos">' + b.itens.map(function (i) { return '<li>' + inline(i) + '</li>'; }).join('') + '</ol>' + selo + '</div>';
    }
    if (b.tipo === 'regras') {
      return '<div class="caixa caixa--regras"><span class="caixa__rotulo">📌 Regras</span><ul class="licao__lista">' +
        b.itens.map(function (i) { return '<li>' + inline(i) + '</li>'; }).join('') + '</ul>' + selo + '</div>';
    }
    if (b.tipo === 'confirmar') {
      return '<details class="caixa caixa--confirmar"><summary>⚠️ Conferir no sistema</summary><ul class="licao__lista">' +
        b.itens.map(function (i) { return '<li>' + inline(i) + '</li>'; }).join('') + '</ul></details>';
    }
    if (b.tipo === 'dica') {
      return '<div class="caixa caixa--dica"><span class="caixa__rotulo">💡 Dica da equipe</span><p class="licao__p">' + inline(b.texto) + '</p></div>';
    }
    if (b.tipo === 'alerta') {
      return '<div class="caixa caixa--alerta"><span class="caixa__rotulo">⚠️ Atenção</span><p class="licao__p">' + inline(b.texto) + '</p></div>';
    }
    if (b.tipo === 'ligacao') {
      return '<div class="caixa caixa--ligacao"><span class="caixa__rotulo">🔗 Ligações</span><p class="licao__p">' + inline(b.texto) + '</p></div>';
    }
    if (b.tipo === 'lista') {
      return '<ul class="licao__lista licao__lista--solta">' + b.itens.map(function (i) { return '<li>' + inline(i) + '</li>'; }).join('') + '</ul>';
    }
    return '<p class="licao__p">' + inline(b.texto || '') + '</p>';
  }

  function abrirTrilha() {
    var p = carregar();
    var html = '<section class="secao__cabeca"><span class="sobrancelha">Trilha</span><h2>7 módulos, 36 lições</h2>' +
      '<p>Conclua uma lição para liberar a próxima — ou ative o modo livre no Perfil.</p></section>';
    C.modulos.forEach(function (m) {
      var feitas = 0;
      var itens = '';
      for (var n = 1; n <= m.total; n++) {
        var id = m.id + '-L' + n;
        var lic = C.licoes[id];
        var st = p.licoes[id];
        var concluida = !!(st && st.concluida);
        if (concluida) feitas++;
        var livre = liberada(id, p);
        var classe = 'licao-item' + (concluida ? ' licao-item--concluida' : '') + (!livre ? ' licao-item--travada' : '');
        var conteudo = '<span class="licao-item__id">' + id + '</span><span class="licao-item__titulo">' + esc(lic.titulo) + '</span>' +
          '<span class="licao-item__meta">' + lic.tempo + ' min · ' + lic.secoes.length + ' seções</span>';
        itens += livre
          ? '<li><a class="' + classe + '" href="#/licao/' + id + '">' + conteudo + (concluida ? '<span class="licao-item__ok">✓</span>' : '') + '</a></li>'
          : '<li><div class="' + classe + '" aria-label="Bloqueada">' + conteudo + '<span class="licao-item__cadeado">🔒</span></div></li>';
      }
      var pct = Math.round(feitas / m.total * 100);
      html += '<section class="painel modulo">' +
        '<h2><span class="cartao__num">' + m.id + '</span> ' + esc(m.nome) + '</h2>' +
        '<ul class="trilha-lista">' + itens + '</ul>' +
        '<div class="barra"><div class="barra__fill" style="width:' + pct + '%"></div></div>' +
        '<span class="vigencia">' + feitas + ' de ' + m.total + ' concluídas</span></section>';
    });
    visaoEl.innerHTML = html;
    animar();
  }

  function abrirLicao(id) {
    var lic = C.licoes[id];
    if (!lic) { location.hash = '#/'; return; }
    var p = carregar();
    var st = p.licoes[id] = p.licoes[id] || { secoesLidas: [], concluida: false };
    var nomeModulo = (C.modulos.find(function (m) { return m.id === lic.modulo; }) || {}).nome || '';
    var lidas = lic.secoes.filter(function (s) { return st.secoesLidas.indexOf(s.id) !== -1; }).length;
    var pct = Math.round(lidas / lic.secoes.length * 100);

    var html = '<nav class="voltar-topo" style="margin:14px 0 0" aria-label="Voltar"><a class="voltar-topo" href="#/">&larr; Trilha</a></nav>' +
      '<section class="painel licao__cabeca"><span class="sobrancelha">' + esc(nomeModulo) + ' · ' + id + '</span>' +
      '<h2 class="licao__titulo">' + esc(lic.titulo) + '</h2>' +
      '<span class="vigencia">' + lic.tempo + ' min de leitura · ' + lidas + '/' + lic.secoes.length + ' seções lidas</span>' +
      '<div class="barra"><div class="barra__fill" style="width:' + pct + '%"></div></div></section>';

    lic.secoes.forEach(function (s) {
      var lida = st.secoesLidas.indexOf(s.id) !== -1;
      html += '<article class="painel secao-licao" data-secao="' + s.id + '">' +
        s.blocos.map(renderBloco).join('') +
        '<div class="acoes"><button type="button" class="botao ' + (lida ? 'botao--discreto' : 'botao--verde') + '" data-entendi="' + s.id + '"' + (lida ? ' disabled' : '') + '>' +
        (lida ? 'Seção lida ✓' : 'Entendi · +5 XP') + '</button></div>' +
        '</article>';
    });

    html += '<div class="acoes"><a class="botao botao--ouro" href="#/perfil">Ver meu progresso</a></div>';
    visaoEl.innerHTML = html;
    animar();

    visaoEl.querySelectorAll('[data-entendi]').forEach(function (botao) {
      botao.addEventListener('click', function () {
        var sid = botao.getAttribute('data-entendi');
        var pp = carregar();
        var lst = pp.licoes[id] = pp.licoes[id] || { secoesLidas: [], concluida: false };
        if (lst.secoesLidas.indexOf(sid) === -1) {
          lst.secoesLidas.push(sid);
          ganharXp(5, 'seção lida');
        }
        if (lst.secoesLidas.length >= lic.secoes.length && !lst.concluida) {
          lst.concluida = true;
          ganharXp(50, 'lição ' + id + ' concluída!');
        }
        salvar(pp);
        abrirLicao(id);
      });
    });

    visaoEl.querySelectorAll('.chip-caminho').forEach(function (chip) {
      chip.addEventListener('click', function (ev) {
        ev.preventDefault();
        var texto = chip.getAttribute('data-copia');
        if (navigator.clipboard) navigator.clipboard.writeText(texto);
        toast('Caminho copiado');
      });
    });

    if (alvoBusca) {
      var alvo = visaoEl.querySelector('[data-secao="' + alvoBusca + '"]') || visaoEl.querySelector('.secao-licao');
      if (alvo) {
        setTimeout(function () {
          alvo.scrollIntoView({ behavior: 'smooth', block: 'start' });
          alvo.classList.add('destaque-busca');
          setTimeout(function () { alvo.classList.remove('destaque-busca'); }, 2400);
        }, 60);
      }
      alvoBusca = null;
    }
  }

  function abrirPerfil() {
    var p = carregar();
    var nv = nivel(p.xp);
    var html = '<nav class="voltar-topo" style="margin:14px 0 0" aria-label="Voltar"><a class="voltar-topo" href="#/">&larr; Trilha</a></nav>' +
      '<section class="painel"><span class="sobrancelha">Perfil</span><h2>Seu progresso</h2>' +
      '<div class="resultado"><span class="resultado__rotulo">⚡ ' + p.xp + ' XP · ' + nv.nome + '</span>' +
      '<div class="resultado__valor">' + nv.nome + '</div>' +
      (nv.proximo ? '<p class="resultado__total">Faltam <strong>' + (nv.proximo.xp - p.xp) + ' XP</strong> para ' + nv.proximo.nome + '</p>' : '<p class="resultado__total">Nível máximo!</p>') +
      '<div class="barra"><div class="barra__fill" style="width:' + nv.pct + '%"></div></div>' +
      '<p class="resultado__total">🔥 Sequência: <strong>' + p.sequencia + ' ' + (p.sequencia === 1 ? 'dia' : 'dias') + '</strong></p></div>' +
      '<p>Modo livre (pular lições bloqueadas):</p>' +
      '<div class="acoes"><label class="item-check' + (p.modoLivre ? ' item-check--feito' : '') + '">' +
      '<input type="checkbox" id="modo-livre"' + (p.modoLivre ? ' checked' : '') + '>' +
      '<span class="item-check__caixa" aria-hidden="true"></span>' +
      '<span class="item-check__texto">Pular por conta própria</span></label></div>' +
      '<h3>Progresso por módulo</h3>';

    C.modulos.forEach(function (m) {
      var feitas = 0;
      for (var n = 1; n <= m.total; n++) {
        var st = p.licoes[m.id + '-L' + n];
        if (st && st.concluida) feitas++;
      }
      var pct = Math.round(feitas / m.total * 100);
      html += '<p class="licao__p"><strong>' + esc(m.nome) + '</strong> · ' + feitas + '/' + m.total + '</p>' +
        '<div class="barra"><div class="barra__fill" style="width:' + pct + '%"></div></div>';
    });

    html += '<div class="acoes">' +
      '<button type="button" class="botao botao--verde" id="exportar">Exportar progresso</button>' +
      '<button type="button" class="botao botao--discreto" id="importar">Importar progresso</button>' +
      '<button type="button" class="botao botao--discreto" id="apagar-progresso">Apagar tudo</button>' +
      '</div><input type="file" id="arquivo-importar" accept="application/json" hidden></section>';
    visaoEl.innerHTML = html;
    animar();

    document.getElementById('modo-livre').addEventListener('change', function (e) {
      var pp = carregar();
      pp.modoLivre = e.target.checked;
      salvar(pp);
      abrirPerfil();
    });

    document.getElementById('exportar').addEventListener('click', function () {
      var blob = new Blob([JSON.stringify(carregar(), null, 2)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'academia-hubstrom-progresso.json';
      a.click();
      URL.revokeObjectURL(a.href);
      toast('Progresso exportado');
    });

    document.getElementById('importar').addEventListener('click', function () {
      document.getElementById('arquivo-importar').click();
    });

    document.getElementById('arquivo-importar').addEventListener('change', function (e) {
      var arquivo = e.target.files[0];
      if (!arquivo) return;
      var leitor = new FileReader();
      leitor.onload = function () {
        try {
          var dados = JSON.parse(leitor.result);
          if (typeof dados.xp !== 'number' || typeof dados.licoes !== 'object') throw new Error('inválido');
          salvar(dados);
          toast('Progresso importado');
          atualizarHud();
          abrirPerfil();
        } catch (err) { toast('Arquivo inválido'); }
      };
      leitor.readAsText(arquivo);
    });

    document.getElementById('apagar-progresso').addEventListener('click', function () {
      if (confirm('Apagar todo o progresso da Academia?')) {
        try { localStorage.removeItem(CHAVE); } catch (e) {}
        atualizarHud();
        abrirPerfil();
        toast('Progresso apagado');
      }
    });
  }

  function animar() {
    visaoEl.querySelectorAll('.painel').forEach(function (el) { el.classList.add('visivel'); });
  }

  function textoDaLicao(lic) {
    return lic.secoes.map(function (s) {
      return s.blocos.map(function (b) {
        return [b.texto, b.nota, b.rotulo].concat(b.itens || [], b.chips || []).join(' ');
      }).join(' ');
    }).join(' ');
  }

  var INDICE = null;
  function indice() {
    if (INDICE) return INDICE;
    INDICE = [];
    Object.keys(licoesOrdenadas()).forEach(function (id) {
      var lic = C.licoes[id];
      var texto = lic.titulo + ' ' + textoDaLicao(lic);
      INDICE.push({ tipo: 'licao', id: id, titulo: lic.titulo, texto: texto, norm: normalizar(texto) });
    });
    C.glossario.forEach(function (g) {
      var texto = g.termo + ' — ' + g.definicao;
      INDICE.push({ tipo: 'glossario', titulo: g.termo, texto: texto, norm: normalizar(texto) });
    });
    return INDICE;
  }

  function licoesOrdenadas() {
    var ord = {};
    ORDEM.forEach(function (id) { ord[id] = true; });
    return ord;
  }

  function distancia(a, b) {
    if (a === b) return 0;
    var m = a.length, n = b.length;
    if (!m || !n) return Math.max(m, n);
    var anterior = [];
    var linha = [];
    for (var j = 0; j <= n; j++) anterior[j] = j;
    for (var i = 1; i <= m; i++) {
      linha[0] = i;
      for (var k = 1; k <= n; k++) {
        linha[k] = Math.min(anterior[k] + 1, linha[k - 1] + 1, anterior[k - 1] + (a[i - 1] === b[k - 1] ? 0 : 1));
      }
      var troca = anterior; anterior = linha.slice(); linha = troca.slice();
    }
    return anterior[n];
  }

  function buscarTermos(q) {
    var tokens = normalizar(q).split(/[^a-z0-9]+/).filter(function (t) { return t.length > 1; });
    if (!tokens.length) return [];
    var resultados = [];
    indice().forEach(function (item) {
      var palavras = item.norm.split(/[^a-z0-9]+/);
      var pontos = 0;
      tokens.forEach(function (tok) {
        var melhor = 0;
        if (item.norm.indexOf(tok) !== -1) melhor = 3;
        else {
          palavras.forEach(function (pal) {
            if (!melhor) {
              if (pal.indexOf(tok) === 0) melhor = 2;
              else if (tok.length >= 5 && (distancia(tok, pal) <= 2)) melhor = 1;
            }
          });
        }
        pontos += melhor;
      });
      if (pontos >= tokens.length) {
        var bonus = normalizar(item.titulo).indexOf(tokens[0]) !== -1 ? 2 : 0;
        resultados.push({ item: item, pontos: pontos + bonus });
      }
    });
    resultados.sort(function (a, b) { return b.pontos - a.pontos; });
    return resultados.slice(0, 10);
  }

  function trecho(item, tokens) {
    var norm = item.norm;
    var pos = -1;
    for (var i = 0; i < tokens.length; i++) {
      pos = norm.indexOf(tokens[i]);
      if (pos !== -1) break;
    }
    if (pos === -1) pos = 0;
    var ini = Math.max(0, pos - 40);
    var fim = Math.min(item.texto.length, ini + 160);
    return (ini > 0 ? '…' : '') + item.texto.slice(ini, fim).trim() + (fim < item.texto.length ? '…' : '');
  }

  function secaoDoTermo(lic, tokens) {
    for (var i = 0; i < lic.secoes.length; i++) {
      var texto = normalizar(lic.secoes[i].blocos.map(function (b) {
        return [b.texto, b.nota, b.rotulo].concat(b.itens || [], b.chips || []).join(' ');
      }).join(' '));
      for (var t = 0; t < tokens.length; t++) {
        if (texto.indexOf(tokens[t]) !== -1) return lic.secoes[i].id;
      }
    }
    return lic.secoes[0].id;
  }

  function abrirBusca() {
    if (buscaAberta) return;
    buscaAberta = true;
    resultadoSelecionado = -1;
    var overlay = document.createElement('div');
    overlay.className = 'busca';
    overlay.id = 'busca';
    overlay.innerHTML =
      '<div class="busca__card" role="dialog" aria-label="Busca na Academia">' +
      '<div class="busca__linha"><svg class="busca__lupa" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 16l5 5" stroke="currentColor" stroke-width="2"/></svg>' +
      '<input id="busca-campo" type="text" placeholder="Buscar lição, menu, termo… ex.: limite atualizações, e-cac" autocomplete="off">' +
      '<span class="kbd">Esc</span></div>' +
      '<ul class="busca__resultados" id="busca-resultados"></ul>' +
      '<p class="busca__dica">Também abre com <span class="kbd">/</span> ou <span class="kbd">Ctrl+K</span> · tolerante a acentos e erros de digitação</p>' +
      '</div>';
    document.body.appendChild(overlay);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) fecharBusca(); });
    var campo = document.getElementById('busca-campo');
    campo.focus();
    campo.addEventListener('input', function () { renderResultados(campo.value); });
    overlay.__campo = campo;
  }

  function fecharBusca() {
    var overlay = document.getElementById('busca');
    if (overlay) overlay.remove();
    buscaAberta = false;
  }

  function renderResultados(q) {
    var ul = document.getElementById('busca-resultados');
    if (!ul) return;
    var tokens = normalizar(q).split(/[^a-z0-9]+/).filter(function (t) { return t.length > 1; });
    var achados = q.trim() ? buscarTermos(q) : [];
    resultadoSelecionado = achados.length ? 0 : -1;
    if (!q.trim()) {
      ul.innerHTML = '<li class="busca__vazio">Digite para buscar em ' + C.modulos.length + ' módulos e ' + C.glossario.length + ' termos do glossário.</li>';
      return;
    }
    if (!achados.length) {
      ul.innerHTML = '<li class="busca__vazio">Não consta nos vídeos. Tente outra palavra (ex.: guias, certificado, XML, WhatsApp).</li>';
      return;
    }
    ul.innerHTML = achados.map(function (r, i) {
      var item = r.item;
      var selo = item.tipo === 'glossario' ? '<span class="selo-breve">Glossário</span>' : '<span class="selo-breve">' + item.id + '</span>';
      var clicavel = item.tipo === 'licao';
      return '<li class="busca__item' + (i === 0 ? ' busca__item--ativo' : '') + '"' + (clicavel ? ' data-licao="' + item.id + '"' : '') + ' data-alvo="' + (clicavel ? secaoDoTermo(C.licoes[item.id], tokens) : '') + '">' +
        selo + '<strong>' + esc(item.titulo) + '</strong>' +
        '<span class="busca__trecho">' + esc(trecho(item, tokens)) + '</span></li>';
    }).join('');
    ul.querySelectorAll('[data-licao]').forEach(function (li) {
      li.addEventListener('click', function () {
        alvoBusca = li.getAttribute('data-alvo');
        var destino = '#/licao/' + li.getAttribute('data-licao');
        fecharBusca();
        if (location.hash === destino) abrirLicao(li.getAttribute('data-licao'));
        else location.hash = destino;
      });
    });
  }

  function navegarResultados(direcao) {
    var ul = document.getElementById('busca-resultados');
    if (!ul) return;
    var itens = ul.querySelectorAll('.busca__item');
    if (!itens.length) return;
    resultadoSelecionado = (resultadoSelecionado + direcao + itens.length) % itens.length;
    itens.forEach(function (el, i) { el.classList.toggle('busca__item--ativo', i === resultadoSelecionado); });
    itens[resultadoSelecionado].scrollIntoView({ block: 'nearest' });
  }

  function ativarResultado() {
    var ul = document.getElementById('busca-resultados');
    if (!ul) return;
    var ativo = ul.querySelector('.busca__item--ativo');
    if (ativo) ativo.click();
  }

  var shiftSolto = false;
  document.addEventListener('keydown', function (e) {
    var alvo = e.target;
    var emCampo = alvo && (alvo.tagName === 'INPUT' || alvo.tagName === 'TEXTAREA' || alvo.isContentEditable);
    if (e.key === 'Shift') {
      if (!emCampo && !buscaAberta) shiftSolto = true;
      return;
    }
    if (shiftSolto) shiftSolto = false;
    if (e.key === '/' && !emCampo && !buscaAberta) { e.preventDefault(); abrirBusca(); return; }
    if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K') && !buscaAberta) { e.preventDefault(); abrirBusca(); return; }
    if (buscaAberta) {
      if (e.key === 'Escape') fecharBusca();
      if (e.key === 'ArrowDown') { e.preventDefault(); navegarResultados(1); }
      if (e.key === 'ArrowUp') { e.preventDefault(); navegarResultados(-1); }
      if (e.key === 'Enter') { e.preventDefault(); ativarResultado(); }
    }
  });

  document.addEventListener('keyup', function (e) {
    if (e.key === 'Shift' && shiftSolto) {
      shiftSolto = false;
      if (!buscaAberta) abrirBusca();
    }
  });

  function rotear() {
    var h = location.hash || '#/';
    var m = h.match(/^#\/licao\/(P\d-L\d+)/);
    if (m) { abrirLicao(m[1]); return; }
    if (h.indexOf('#/perfil') === 0) { abrirPerfil(); return; }
    abrirTrilha();
  }

  window.addEventListener('hashchange', rotear);

  atualizarHud();
  rotear();
})();
