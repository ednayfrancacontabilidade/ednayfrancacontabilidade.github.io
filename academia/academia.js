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

  function vazio() {
    return { xp: 0, sequencia: 0, ultimaAtividade: null, modoLivre: false, licoes: {}, pausas: {}, chefões: {}, conquistas: [], cartoes: {}, desafio: null, relatorios: [], contadores: { onde: 0, buscas: 0 }, congelamento: null, concluidasPorDia: {}, nome: '' };
  }

  function carregar() {
    try {
      var p = JSON.parse(localStorage.getItem(CHAVE));
      if (!p || typeof p !== 'object') return vazio();
      p.licoes = p.licoes || {};
      p.pausas = p.pausas || {};
      p['chefões'] = p['chefões'] || {};
      p.conquistas = p.conquistas || [];
      p.cartoes = p.cartoes || {};
      p.desafio = p.desafio || null;
      p.relatorios = Array.isArray(p.relatorios) ? p.relatorios : [];
      p.contadores = p.contadores || { onde: 0, buscas: 0 };
      p.congelamento = p.congelamento || null;
      p.concluidasPorDia = p.concluidasPorDia || {};
      p.nome = p.nome || '';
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
    var hoje = hojeISO();
    if (p.ultimaAtividade === hoje) return;
    var ontem = somarDias(hoje, -1);
    if (p.ultimaAtividade === ontem) {
      p.sequencia = p.sequencia + 1;
    } else if (p.ultimaAtividade) {
      var semana = semanaISO();
      if (p.congelamento !== semana) {
        p.congelamento = semana;
        p.sequencia = p.sequencia + 1;
        p.congeladoAviso = true;
      } else {
        p.sequencia = 1;
      }
    } else {
      p.sequencia = 1;
    }
    p.ultimaAtividade = hoje;
    if (p.congeladoAviso) { p.congeladoAviso = false; toast('❄️ Congelamento da semana usado — sequência preservada'); }
    if (p.sequencia >= 7) garantirConquista('sequencia7', 'Sequência de 7 dias', p);
    if (p.sequencia >= 30) garantirConquista('sequencia30', 'Sequência de 30 dias', p);
  }

  var INTERVALOS = { 1: 1, 2: 3, 3: 7 };

  function hojeISO() { return new Date().toISOString().slice(0, 10); }

  function somarDias(iso, dias) {
    var d = new Date(iso + 'T12:00:00Z');
    d.setUTCDate(d.getUTCDate() + dias);
    return d.toISOString().slice(0, 10);
  }

  function cartoesDevidos(p) {
    var hoje = hojeISO();
    var devidos = [];
    Object.keys(p.cartoes).forEach(function (qid) {
      var card = p.cartoes[qid];
      if (card.proxima <= hoje) {
        var q = C.perguntas.find(function (x) { return x.id === qid; });
        if (q) devidos.push({ q: q, card: card });
      }
    });
    devidos.sort(function (a, b) { return a.card.proxima < b.card.proxima ? -1 : 1; });
    return devidos;
  }

  var CONQUISTAS = [
    { id: 'detetive', nome: 'Detetive de Caminhos', descricao: '10 acertos em "Onde fica?"' },
    { id: 'sem-erro', nome: 'Sem Erro', descricao: 'mini-quiz com 100% na primeira tentativa' },
    { id: 'maratona', nome: 'Maratona', descricao: '3 lições concluídas no mesmo dia' },
    { id: 'sequencia7', nome: 'Sequência de 7 dias', descricao: '7 dias seguidos de atividade' },
    { id: 'sequencia30', nome: 'Sequência de 30 dias', descricao: '30 dias seguidos de atividade' },
    { id: 'consultor', nome: 'Consultor', descricao: '20 buscas na consulta rápida' },
    { id: 'cacador', nome: 'Caçador de Dúvidas', descricao: '3 itens reportados como incorretos' }
  ];

  function garantirConquista(id, nome, pOp) {
    var p = pOp || carregar();
    if (p.conquistas.indexOf(id) !== -1) return;
    p.conquistas.push(id);
    salvar(p);
    toast('🏅 Conquista: ' + nome);
  }

  function rastrearAcertoQuiz(q, correta) {
    if (!correta || q.type !== 'where') return;
    var p = carregar();
    p.contadores = p.contadores || { onde: 0, buscas: 0 };
    p.contadores.onde = (p.contadores.onde || 0) + 1;
    salvar(p);
    if (p.contadores.onde >= 10) garantirConquista('detetive', 'Detetive de Caminhos', p);
  }

  function semanaISO() {
    var d = new Date();
    var inicio = new Date(d.getFullYear(), 0, 1);
    var dia = Math.floor((d - inicio) / 86400000);
    return d.getFullYear() + '-s' + Math.ceil((dia + inicio.getDay() + 1) / 7);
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
      '<span class="hud__item hud__nivel">' + nv.nome + '</span>' +
      '<span class="hud__item">🔥 ' + p.sequencia + '</span>' +
      '<a class="botao botao--discreto" href="#/revisao">🃏 ' + cartoesDevidos(p).length + '</a>' +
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

  function perguntasDaLicao(id) {
    return C.perguntas.filter(function (q) { return q.lessonId === id; });
  }

  function embaralhar(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function rotuloTipo(q) {
    if (q.type === 'where') return 'Onde fica?';
    if (q.type === 'tf') return 'Verdadeiro ou falso';
    if (q.type === 'order') return 'Ordene os passos';
    if (q.type === 'case') return 'Caso prático';
    if (q.type === 'cloze') return 'Complete a lacuna';
    return 'Múltipla escolha';
  }

  function opcoesHtml(q) {
    return q.options.map(function (o, i) {
      if (q.type === 'order') return '<button type="button" class="desafio__opcao ordem-item" data-i="' + i + '">' + esc(o) + '</button>';
      if (q.type === 'where') return '<button type="button" class="desafio__opcao" data-i="' + i + '">' + o.split(' > ').map(esc).join('<span class="chip-seta" aria-hidden="true"> › </span>') + '</button>';
      return '<button type="button" class="desafio__opcao" data-i="' + i + '">' + inline(o) + '</button>';
    }).join('');
  }

  function renderizarQuiz(container, perguntas, aoFinalizar, aoResponder) {
    var idx = 0;
    var acertos = 0;

    function atual() {
      var q = perguntas[idx];
      container.innerHTML =
        '<div class="desafio">' +
        '<span class="resultado__rotulo">' + rotuloTipo(q) + ' · ' + (idx + 1) + ' de ' + perguntas.length + '</span>' +
        '<h3 class="desafio__pergunta">' + inline(q.prompt) + '</h3>' +
        '<div class="desafio__opcoes">' + opcoesHtml(q) + '</div>' +
        '</div>';
      var desafioEl = container.querySelector('.desafio');
      var opcoesEl = container.querySelector('.desafio__opcoes');

      function finalizar(correta, escolhido) {
        acertos += correta ? 1 : 0;
        if (aoResponder) aoResponder(q, correta);
        rastrearAcertoQuiz(q, correta);
        if (q.type === 'order') {
          opcoesEl.querySelectorAll('.ordem-item').forEach(function (b) {
            var bi = Number(b.getAttribute('data-i'));
            b.classList.add('desafio__opcao--certa');
            var badge = b.querySelector('.ordem-item__badge');
            if (!badge) { badge = document.createElement('span'); badge.className = 'ordem-item__badge'; b.appendChild(badge); }
            badge.textContent = bi + 1;
          });
        } else {
          opcoesEl.querySelectorAll('.desafio__opcao').forEach(function (b) {
            b.disabled = true;
            var bi = Number(b.getAttribute('data-i'));
            if (bi === q.answer) b.classList.add('desafio__opcao--certa');
          });
          if (!correta) {
            var escolhidoEl = opcoesEl.querySelector('[data-i="' + escolhido + '"]');
            if (escolhidoEl) escolhidoEl.classList.add('desafio__opcao--errada');
          }
        }
        var fb = document.createElement('p');
        fb.className = 'desafio__feedback' + (correta ? ' desafio__feedback--ok' : ' desafio__feedback--erro');
        fb.textContent = (correta ? '✓ ' : '✗ ') + (q.explanation || '');
        desafioEl.appendChild(fb);
        var acoes = document.createElement('div');
        acoes.className = 'acoes';
        var btn = document.createElement('button');
        btn.className = 'botao botao--verde';
        btn.textContent = idx + 1 >= perguntas.length ? 'Ver resultado' : 'Próxima';
        btn.addEventListener('click', function () {
          idx++;
          if (idx >= perguntas.length) aoFinalizar(Math.round(acertos / perguntas.length * 100), container);
          else atual();
        });
        acoes.appendChild(btn);
        desafioEl.appendChild(acoes);
      }

      if (q.type === 'order') {
        var escolha = [];
        opcoesEl.querySelectorAll('.ordem-item').forEach(function (botao) {
          botao.addEventListener('click', function () {
            if (escolha.length >= q.options.length) return;
            if (botao.classList.contains('ordem-item--escolhido')) return;
            escolha.push(Number(botao.getAttribute('data-i')));
            botao.classList.add('ordem-item--escolhido');
            var badge = document.createElement('span');
            badge.className = 'ordem-item__badge';
            badge.textContent = escolha.length;
            botao.appendChild(badge);
            if (escolha.length === q.options.length) {
              var correta = escolha.every(function (v, pos) { return v === pos; });
              finalizar(correta);
            }
          });
        });
      } else {
        var escolhido = null;
        opcoesEl.querySelectorAll('.desafio__opcao').forEach(function (botao) {
          botao.addEventListener('click', function () {
            if (escolhido !== null) return;
            escolhido = Number(botao.getAttribute('data-i'));
            finalizar(escolhido === q.answer, escolhido);
          });
        });
      }
    }

    atual();
  }

  function responderPausa(qid, correta) {
    var p = carregar();
    var st = p.pausas[qid] = p.pausas[qid] || { tentou: false, acertou: false };
    if (correta && !st.acertou) {
      var quantidade = st.tentou ? 5 : 10;
      st.acertou = true;
      salvar(p);
      ganharXp(quantidade, 'desafio acertado');
      return;
    }
    if (!correta) { st.tentou = true; salvar(p); }
  }

  function montarPausa(container, q) {
    var p = carregar();
    var ja = p.pausas[q.id] && p.pausas[q.id].acertou;

    function render() {
      container.innerHTML =
        '<div class="desafio">' +
        '<span class="resultado__rotulo">Pausa de revisão · ' + rotuloTipo(q) + ' · +' + (ja ? 'feito' : '10 XP') + '</span>' +
        '<h3 class="desafio__pergunta">' + inline(q.prompt) + '</h3>' +
        '<div class="desafio__opcoes">' + opcoesHtml(q) + '</div>' +
        '<div class="acoes"><button type="button" class="botao botao--discreto" data-pular>Pular</button></div>' +
        '</div>';
      var desafioEl = container.querySelector('.desafio');
      var opcoesEl = container.querySelector('.desafio__opcoes');

      function finalizar(correta, escolhido) {
        if (q.type === 'order') {
          opcoesEl.querySelectorAll('.ordem-item').forEach(function (b) {
            var bi = Number(b.getAttribute('data-i'));
            b.classList.add('desafio__opcao--certa');
            var badge = b.querySelector('.ordem-item__badge');
            if (!badge) { badge = document.createElement('span'); badge.className = 'ordem-item__badge'; b.appendChild(badge); }
            badge.textContent = bi + 1;
          });
        } else {
          opcoesEl.querySelectorAll('.desafio__opcao').forEach(function (b) {
            b.disabled = true;
            var bi = Number(b.getAttribute('data-i'));
            if (bi === q.answer) b.classList.add('desafio__opcao--certa');
          });
          if (!correta) {
            var escolhidoEl = opcoesEl.querySelector('[data-i="' + escolhido + '"]');
            if (escolhidoEl) escolhidoEl.classList.add('desafio__opcao--errada');
          }
        }
        var fb = document.createElement('p');
        fb.className = 'desafio__feedback' + (correta ? ' desafio__feedback--ok' : ' desafio__feedback--erro');
        fb.textContent = (correta ? '✓ ' : '✗ ') + (q.explanation || '');
        desafioEl.insertBefore(fb, desafioEl.querySelector('.acoes'));
        responderPausa(q.id, correta);
        rastrearAcertoQuiz(q, correta);
        var acoes = desafioEl.querySelector('.acoes');
        acoes.innerHTML = '';
        if (correta) {
          var ok = document.createElement('button');
          ok.className = 'botao botao--discreto';
          ok.disabled = true;
          ok.textContent = '✓ Respondida';
          acoes.appendChild(ok);
        } else {
          var retry = document.createElement('button');
          retry.className = 'botao botao--verde';
          retry.textContent = 'Tentar de novo (+5 XP)';
          retry.addEventListener('click', render);
          acoes.appendChild(retry);
        }
      }

      container.querySelector('[data-pular]').addEventListener('click', function () {
        container.innerHTML = '<p class="licao__p">Pausa pulada — sem XP. Ela continua disponível se você recarregar a lição.</p>';
      });

      if (ja) {
        opcoesEl.querySelectorAll('.desafio__opcao').forEach(function (b) {
          b.disabled = true;
          var bi = Number(b.getAttribute('data-i'));
          if (q.type === 'order') b.classList.add('desafio__opcao--certa');
          else if (bi === q.answer) b.classList.add('desafio__opcao--certa');
        });
        var fb = document.createElement('p');
        fb.className = 'desafio__feedback desafio__feedback--ok';
        fb.textContent = '✓ Você já respondeu esta pausa. ' + (q.explanation || '');
        desafioEl.insertBefore(fb, desafioEl.querySelector('.acoes'));
        return;
      }

      if (q.type === 'order') {
        var escolha = [];
        opcoesEl.querySelectorAll('.ordem-item').forEach(function (botao) {
          botao.addEventListener('click', function () {
            if (escolha.length >= q.options.length) return;
            if (botao.classList.contains('ordem-item--escolhido')) return;
            escolha.push(Number(botao.getAttribute('data-i')));
            botao.classList.add('ordem-item--escolhido');
            var badge = document.createElement('span');
            badge.className = 'ordem-item__badge';
            badge.textContent = escolha.length;
            botao.appendChild(badge);
            if (escolha.length === q.options.length) {
              finalizar(escolha.every(function (v, pos) { return v === pos; }));
            }
          });
        });
      } else {
        var escolhido = null;
        opcoesEl.querySelectorAll('.desafio__opcao').forEach(function (botao) {
          botao.addEventListener('click', function () {
            if (escolhido !== null) return;
            escolhido = Number(botao.getAttribute('data-i'));
            finalizar(escolhido === q.answer, escolhido);
          });
        });
      }
    }

    render();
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
    var html = seletorModos('jogo') +
      '<section class="secao__cabeca"><span class="sobrancelha">Trilha</span><h2>7 módulos, 36 lições</h2>' +
      '<p>Conclua uma lição (seções + mini-quiz 70%) para liberar a próxima. Vencendo o chefão de cada módulo: +150 XP.</p></section>';

    var hoje = hojeISO();
    var devidos = cartoesDevidos(p);
    var desafioFeito = !!(p.desafio && p.desafio.data === hoje && p.desafio.feito);
    var poolDesafio = C.perguntas.filter(function (q) {
      var stl = p.licoes[q.lessonId];
      return stl && (stl.iniciada || stl.concluida);
    });
    html += '<section class="painel"><span class="sobrancelha">Rotina diária</span><h2>Passo rápido de hoje</h2>' +
      '<ul class="trilha-lista">' +
      '<li><a class="licao-item" href="#/revisao"><span class="licao-item__id">🃏</span><span class="licao-item__titulo">Revisão de cartões</span><span class="licao-item__meta">' + (devidos.length ? devidos.length + ' para hoje' : 'em dia') + '</span></a></li>' +
      '<li><div class="licao-item"><span class="licao-item__id">🎯</span><span class="licao-item__titulo">Desafio do dia</span><span class="licao-item__meta" id="desafio-meta">' + (desafioFeito ? '✓ feito' : (poolDesafio.length ? '+20 XP' : 'abra uma lição')) + '</span></div></li>' +
      '</ul><div id="desafio-area"></div></section>';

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
          '<span class="licao-item__meta">' + lic.tempo + ' min</span>';
        itens += livre
          ? '<li><a class="' + classe + '" href="#/licao/' + id + '">' + conteudo + (concluida ? '<span class="licao-item__ok">✓</span>' : '') + '</a></li>'
          : '<li><div class="' + classe + '" aria-label="Bloqueada">' + conteudo + '<span class="licao-item__cadeado">🔒</span></div></li>';
      }
      var pct = Math.round(feitas / m.total * 100);
      var chefaoSt = p['chefões'][m.id];
      var vencido = !!(chefaoSt && chefaoSt.vencido);
      itens += (feitas === m.total)
        ? '<li><a class="licao-item licao-item--chefao" href="#/chefao/' + m.id + '"><span class="licao-item__id">🏆</span><span class="licao-item__titulo">Chefão de ' + esc(m.nome) + '</span><span class="licao-item__meta">' + (vencido ? 'vencido ✓' : 'pronto') + '</span></a></li>'
        : '<li><div class="licao-item licao-item--travada licao-item--chefao"><span class="licao-item__id">🏆</span><span class="licao-item__titulo">Chefão de ' + esc(m.nome) + '</span><span class="licao-item__meta">conclua o módulo</span></div></li>';
      html += '<section class="painel modulo">' +
        '<h2><span class="cartao__num">' + m.id + '</span> ' + esc(m.nome) + '</h2>' +
        '<ul class="trilha-lista">' + itens + '</ul>' +
        '<div class="barra"><div class="barra__fill" style="width:' + pct + '%"></div></div>' +
        '<span class="vigencia">' + feitas + ' de ' + m.total + ' concluídas</span></section>';
    });
    visaoEl.innerHTML = html;
    animar();
    montarDesafio();
  }

  function atualizarCabecalhoLicao(id) {
    var lic = C.licoes[id];
    var p = carregar();
    var st = p.licoes[id] || { secoesLidas: [], concluida: false };
    var lidas = lic.secoes.filter(function (s) { return st.secoesLidas.indexOf(s.id) !== -1; }).length;
    var quizOk = st.quiz && st.quiz.feito && st.quiz.pct >= 70;
    var pct = Math.round((lidas + (quizOk ? 1 : 0)) / (lic.secoes.length + 1) * 100);
    var metaEl = document.getElementById('lic-meta');
    var barraEl = document.getElementById('lic-barra');
    if (metaEl) {
      metaEl.textContent = lic.tempo + ' min · ' + lidas + '/' + lic.secoes.length + ' seções · mini-quiz: ' +
        (st.quiz && st.quiz.feito ? st.quiz.pct + '%' : 'pendente') + (st.concluida ? ' · ✓ concluída' : '');
    }
    if (barraEl) barraEl.style.width = pct + '%';
  }

  function revisarConclusao(id) {
    var lic = C.licoes[id];
    var p = carregar();
    var st = p.licoes[id];
    if (!st || st.concluida) return;
    var secoesOk = st.secoesLidas.length >= lic.secoes.length;
    var quizOk = st.quiz && st.quiz.feito && st.quiz.pct >= 70;
    if (secoesOk && quizOk) {
      st.concluida = true;
      p.concluidasPorDia = p.concluidasPorDia || {};
      var dia = hojeISO();
      p.concluidasPorDia[dia] = (p.concluidasPorDia[dia] || 0) + 1;
      salvar(p);
      if (p.concluidasPorDia[dia] >= 3) garantirConquista('maratona', 'Maratona', p);
      ganharXp(50, 'lição ' + id + ' concluída!');
      atualizarCabecalhoLicao(id);
    }
  }

  function abrirLicao(id) {
    var lic = C.licoes[id];
    if (!lic) { location.hash = '#/'; return; }
    var p = carregar();
    var st = p.licoes[id] = p.licoes[id] || { secoesLidas: [], concluida: false };
    if (!st.iniciada) st.iniciada = true;
    perguntasDaLicao(id).forEach(function (q) {
      if (q.type === 'cloze' && !p.cartoes[q.id]) p.cartoes[q.id] = { caixa: 1, proxima: hojeISO() };
    });
    salvar(p);
    var nomeModulo = (C.modulos.find(function (m) { return m.id === lic.modulo; }) || {}).nome || '';

    var html = '<nav class="voltar-topo" style="margin:14px 0 0" aria-label="Voltar"><a class="voltar-topo" href="#/trilha">&larr; Trilha</a></nav>' +
      '<section class="painel licao__cabeca"><span class="sobrancelha">' + esc(nomeModulo) + ' · ' + id + '</span>' +
      '<h2 class="licao__titulo">' + esc(lic.titulo) + '</h2>' +
      '<span class="vigencia" id="lic-meta"></span>' +
      '<div class="barra"><div class="barra__fill" id="lic-barra" style="width:0"></div></div></section>';

    var pool = perguntasDaLicao(id);
    var pausaQ = pool.filter(function (q) { return q.source === 'manual'; })[0] || pool[0];
    var quizPool = pool.filter(function (q) { return q !== pausaQ; });
    if (!quizPool.length) quizPool = pool.slice();

    lic.secoes.forEach(function (s, si) {
      var lida = st.secoesLidas.indexOf(s.id) !== -1;
      html += '<article class="painel secao-licao" data-secao="' + s.id + '">' +
        s.blocos.map(renderBloco).join('') +
        '<div class="acoes"><button type="button" class="botao ' + (lida ? 'botao--discreto' : 'botao--verde') + '" data-entendi="' + s.id + '"' + (lida ? ' disabled' : '') + '>' +
        (lida ? 'Seção lida ✓' : 'Entendi · +5 XP') + '</button>' +
        '<button type="button" class="botao botao--discreto" data-reportar="' + s.id + '">⚠️ Isso está diferente no sistema</button></div>' +
        '</article>';
      if (si === 0) html += '<article class="painel secao-licao" id="pausa-area" aria-label="Pausa de revisão"></article>';
    });

    html += '<article class="painel secao-licao" id="mini-quiz">' +
      '<h3 class="licao__p"><strong>Mini-quiz da lição</strong></h3>' +
      '<p class="licao__p">Acerte <strong>70%</strong> para concluir a lição. Errar não pune: entenda a explicação e tente de novo.</p>' +
      '<div id="quiz-area"></div></article>' +
      '<div class="acoes"><a class="botao botao--ouro" href="#/perfil">Ver meu progresso</a></div>';

    visaoEl.innerHTML = html;
    animar();
    atualizarCabecalhoLicao(id);

    if (pausaQ) montarPausa(document.getElementById('pausa-area'), pausaQ);

    visaoEl.querySelectorAll('[data-entendi]').forEach(function (botao) {
      botao.addEventListener('click', function () {
        var sid = botao.getAttribute('data-entendi');
        var pp = carregar();
        var lst = pp.licoes[id] = pp.licoes[id] || { secoesLidas: [], concluida: false };
        var novo = lst.secoesLidas.indexOf(sid) === -1;
        if (novo) lst.secoesLidas.push(sid);
        salvar(pp);
        if (novo) ganharXp(5, 'seção lida');
        botao.textContent = 'Seção lida ✓';
        botao.disabled = true;
        botao.classList.remove('botao--verde');
        botao.classList.add('botao--discreto');
        atualizarCabecalhoLicao(id);
        revisarConclusao(id);
      });
    });

    ligarReportes(visaoEl, id);

    visaoEl.querySelectorAll('.chip-caminho').forEach(function (chip) {
      chip.addEventListener('click', function (ev) {
        ev.preventDefault();
        if (navigator.clipboard) navigator.clipboard.writeText(chip.getAttribute('data-copia'));
        toast('Caminho copiado');
      });
    });

    var quizArea = document.getElementById('quiz-area');

    function montarInicioQuiz() {
      if (st.quiz && st.quiz.feito) {
        quizArea.innerHTML = '<div class="resultado"><span class="resultado__rotulo">Mini-quiz</span>' +
          '<div class="resultado__valor">' + st.quiz.pct + '%</div>' +
          '<p class="resultado__total">' + (st.quiz.pct >= 70 ? '✓ Aprovado — conta para concluir a lição.' : 'Abaixo de 70%: leia o feedback e tente de novo.') + '</p></div>' +
          '<div class="acoes"><button type="button" class="botao botao--discreto" id="refazer-quiz">Refazer mini-quiz</button></div>';
        document.getElementById('refazer-quiz').addEventListener('click', iniciarQuiz);
      } else {
        quizArea.innerHTML = '<div class="acoes"><button type="button" class="botao botao--verde" id="iniciar-quiz">Iniciar mini-quiz (' + Math.min(4, quizPool.length) + ' perguntas)</button></div>';
        document.getElementById('iniciar-quiz').addEventListener('click', iniciarQuiz);
      }
    }

    function iniciarQuiz() {
      var primeiraTentativa = !st.quiz;
      var escolhidas = embaralhar(quizPool).slice(0, Math.min(4, quizPool.length));
      renderizarQuiz(quizArea, escolhidas, function (pct, container) {
        if (primeiraTentativa && pct === 100) garantirConquista('sem-erro', 'Sem Erro');
        var pp = carregar();
        var lst = pp.licoes[id] = pp.licoes[id] || { secoesLidas: [], concluida: false };
        lst.quiz = { pct: pct, feito: true };
        salvar(pp);
        st = pp.licoes[id];
        toast('Mini-quiz: ' + pct + '%');
        container.innerHTML = '<div class="resultado"><span class="resultado__rotulo">Mini-quiz</span>' +
          '<div class="resultado__valor">' + pct + '%</div>' +
          '<p class="resultado__total">' + (pct >= 70 ? '✓ Aprovado!' : 'Abaixo de 70% — releia e tente de novo. Sem punição.') + '</p></div>' +
          '<div class="acoes"><button type="button" class="botao botao--discreto" id="refazer-quiz">Refazer mini-quiz</button></div>';
        document.getElementById('refazer-quiz').addEventListener('click', iniciarQuiz);
        atualizarCabecalhoLicao(id);
        revisarConclusao(id);
      });
    }

    montarInicioQuiz();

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

  function abrirChefao(modId) {
    var mod = C.modulos.find(function (m) { return m.id === modId; });
    if (!mod) { location.hash = '#/'; return; }
    var p = carregar();
    var concluidas = 0;
    for (var n = 1; n <= mod.total; n++) {
      var st = p.licoes[mod.id + '-L' + n];
      if (st && st.concluida) concluidas++;
    }
    var html = '<nav class="voltar-topo" style="margin:14px 0 0" aria-label="Voltar"><a class="voltar-topo" href="#/trilha">&larr; Trilha</a></nav>' +
      '<section class="painel"><span class="sobrancelha">Chefão · ' + mod.id + '</span>' +
      '<h2 class="licao__titulo">🏆 Chefão de ' + esc(mod.nome) + '</h2>';

    if (concluidas < mod.total) {
      html += '<p class="licao__p">Complete as ' + mod.total + ' lições do módulo para desafiar o chefão. Concluídas: <strong>' + concluidas + '/' + mod.total + '</strong>.</p></section>';
      visaoEl.innerHTML = html;
      animar();
      return;
    }

    var chefaoSt = p['chefões'][mod.id];
    html += '<p class="licao__p">Acerte <strong>80%</strong> para vencer: <strong>+150 XP</strong> e a conquista do módulo. Errar não pune.</p>' +
      '<div id="chefao-area"></div></section>';
    visaoEl.innerHTML = html;
    animar();
    var area = document.getElementById('chefao-area');

    function inicio() {
      var vencido = !!(chefaoSt && chefaoSt.vencido);
      area.innerHTML = '<div class="resultado"><span class="resultado__rotulo">Chefão de ' + esc(mod.nome) + '</span>' +
        '<div class="resultado__valor">' + (vencido ? 'Vencido ✓' : (chefaoSt ? 'Melhor: ' + chefaoSt.melhor + '%' : 'Pronto')) + '</div>' +
        '<p class="resultado__total">' + (vencido ? '🏆 Conquista assegurada. Pode reforçar quando quiser.' : 'Sem punição por erro — treine à vontade.') + '</p></div>' +
        '<div class="acoes"><button type="button" class="botao botao--verde" id="iniciar-chefao">Iniciar chefão</button></div>';
      document.getElementById('iniciar-chefao').addEventListener('click', jogar);
    }

    function jogar() {
      var pool = C.perguntas.filter(function (q) { return q.lessonId.slice(0, 2) === mod.id; });
      var escolhidas = embaralhar(pool).slice(0, Math.min(6, pool.length));
      renderizarQuiz(area, escolhidas, function (pct, container) {
        var pp = carregar();
        var cs = pp['chefões'][mod.id] = pp['chefões'][mod.id] || { melhor: 0, vencido: false };
        cs.melhor = Math.max(cs.melhor, pct);
        var venceuAgora = pct >= 80 && !cs.vencido;
        if (venceuAgora) {
          cs.vencido = true;
          if (pp.conquistas.indexOf(mod.id) === -1) pp.conquistas.push(mod.id);
        }
        salvar(pp);
        if (venceuAgora) {
          ganharXp(150, 'chefão ' + mod.nome + ' vencido!');
          toast('🏆 Conquista: ' + mod.nome);
        } else {
          toast('Chefão: ' + pct + '%' + (pct >= 80 ? '' : ' — acerte 80% para vencer'));
        }
        container.innerHTML = '<div class="resultado"><span class="resultado__rotulo">Resultado do chefão</span>' +
          '<div class="resultado__valor">' + pct + '%</div>' +
          '<p class="resultado__total">' + (pct >= 80 ? '🏆 Vencido! Conquista de ' + esc(mod.nome) + ' conquistada.' : 'Abaixo de 80% — releia as lições e volte mais forte.') + '</p></div>' +
          '<div class="acoes"><button type="button" class="botao botao--discreto" id="tentar-chefao">Tentar de novo</button>' +
          '<a class="botao botao--ouro" href="#/trilha">Voltar à trilha</a></div>';
        document.getElementById('tentar-chefao').addEventListener('click', jogar);
      });
    }

    inicio();
  }

  function montarDesafio() {
    var area = document.getElementById('desafio-area');
    if (!area) return;
    var p = carregar();
    var hoje = hojeISO();
    var pool = C.perguntas.filter(function (q) {
      var stl = p.licoes[q.lessonId];
      return stl && (stl.iniciada || stl.concluida);
    });

    if (p.desafio && p.desafio.data === hoje && p.desafio.feito) {
      area.innerHTML = '<p class="licao__p">✓ Desafio de hoje concluído — os +20 XP já entraram. Novo desafio amanhã.</p>';
      return;
    }
    if (!pool.length) {
      area.innerHTML = '<p class="licao__p">Abra a primeira lição para liberar o desafio diário (+20 XP).</p>';
      return;
    }

    var partes = hoje.split('-');
    var semente = Number(partes[0]) * 10000 + Number(partes[1]) * 100 + Number(partes[2]);
    var q = pool[semente % pool.length];

    function jogar() {
      renderizarQuiz(area, [q], function (pct, container) {
        if (pct >= 100) {
          var pp = carregar();
          pp.desafio = { data: hoje, feito: true };
          salvar(pp);
          ganharXp(20, 'desafio diário concluído');
          container.innerHTML = '<div class="resultado"><span class="resultado__rotulo">Desafio diário</span><div class="resultado__valor">✓ +20 XP</div><p class="resultado__total">Amanhã tem outro sorteio.</p></div>';
        } else {
          container.innerHTML = '<div class="resultado"><span class="resultado__rotulo">Desafio diário</span><div class="resultado__valor">Quase!</div><p class="resultado__total">Sem punição — releia a explicação e volte quando estiver pronto. O desafio espera até acertar.</p></div>' +
            '<div class="acoes"><button type="button" class="botao botao--verde" id="tentar-desafio">Tentar de novo</button></div>';
          document.getElementById('tentar-desafio').addEventListener('click', jogar);
        }
        var meta = document.getElementById('desafio-meta');
        if (meta && pct >= 100) meta.textContent = '✓ feito';
      });
    }

    area.innerHTML = '<div class="acoes"><button type="button" class="botao botao--ouro" id="revelar-desafio">Revelar o desafio de hoje</button></div>';
    document.getElementById('revelar-desafio').addEventListener('click', jogar);
  }

  function abrirRevisao() {
    var p = carregar();
    var devidos = cartoesDevidos(p);
    var total = Object.keys(p.cartoes).length;
    var html = '<nav class="voltar-topo" style="margin:14px 0 0" aria-label="Voltar"><a class="voltar-topo" href="#/trilha">&larr; Trilha</a></nav>' +
      '<section class="painel"><span class="sobrancelha">Revisão</span><h2 class="licao__titulo">🃏 Cartões de hoje</h2>' +
      '<p class="licao__p">Repetição espaçada (caixas de Leitner): acertou, o cartão avança e volta em <strong>1, 3 ou 7 dias</strong>; errou, volta à <strong>caixa 1</strong> e reaparece amanhã. +3 XP por acerto.</p>' +
      '<div id="revisao-area"></div></section>';
    visaoEl.innerHTML = html;
    animar();
    var area = document.getElementById('revisao-area');

    if (!total) {
      area.innerHTML = '<div class="resultado"><span class="resultado__rotulo">Fila vazia</span><div class="resultado__valor">Sem cartões ainda</div><p class="resultado__total">Os cartões nascem sozinhos das lacunas das lições que você abre — complete a trilha e a fila enche.</p></div>';
      return;
    }
    if (!devidos.length) {
      var proxima = null;
      Object.keys(p.cartoes).forEach(function (qid) {
        var c = p.cartoes[qid];
        if (!proxima || c.proxima < proxima) proxima = c.proxima;
      });
      area.innerHTML = '<div class="resultado"><span class="resultado__rotulo">Tudo em dia</span><div class="resultado__valor">Nada para hoje</div><p class="resultado__total">Próximo cartão em ' + proxima + '. Continue a trilha ou volte amanhã.</p></div>';
      return;
    }

    area.innerHTML = '<div class="acoes"><button type="button" class="botao botao--verde" id="revisar">Revisar ' + Math.min(10, devidos.length) + ' cartões</button></div>';
    document.getElementById('revisar').addEventListener('click', function () {
      var escolhidos = devidos.slice(0, 10).map(function (d) { return d.q; });
      renderizarQuiz(area, escolhidos, function (pct, container) {
        container.innerHTML = '<div class="resultado"><span class="resultado__rotulo">Sessão de revisão</span><div class="resultado__valor">' + pct + '%</div><p class="resultado__total">Cartões errados voltam à caixa 1 (amanhã); os certos voltam em 3 ou 7 dias.</p></div>' +
          '<div class="acoes"><a class="botao botao--ouro" href="#/trilha">Voltar à trilha</a></div>';
      }, function (q, correta) {
        var pp = carregar();
        var card = pp.cartoes[q.id];
        if (!card) return;
        if (correta) {
          card.caixa = Math.min(3, card.caixa + 1);
          card.proxima = somarDias(hojeISO(), INTERVALOS[card.caixa]);
        } else {
          card.caixa = 1;
          card.proxima = somarDias(hojeISO(), 1);
        }
        salvar(pp);
        if (correta) ganharXp(3, 'cartão acertado');
      });
    });
  }

  function seletorModos(ativo) {
    var wikiAtiva = ativo === 'wiki';
    return '<section class="painel"><span class="sobrancelha">Dois modos</span><h2>Como você quer usar a Academia?</h2>' +
      '<div class="grade grade--bento">' +
      '<a class="cartao cartao--medio modo-card' + (wikiAtiva ? ' modo-card--ativo' : '') + '" href="#/wiki">' +
      '<span class="cartao__num">📚</span><h3>Consultar (wiki)</h3>' +
      '<p>Busca livre, glossário e todas as lições destravadas para consulta rápida' + (wikiAtiva ? ' — você está aqui.' : '.') + '</p></a>' +
      '<a class="cartao cartao--medio modo-card' + (wikiAtiva ? '' : ' modo-card--ativo') + '" href="#/trilha">' +
      '<span class="cartao__num">🎮</span><h3>Aprender jogando</h3>' +
      '<p>Trilha com XP, quizzes, chefões, cartões de revisão e desafio diário' + (wikiAtiva ? '.' : ' — você está aqui.') + '</p></a>' +
      '</div></section>';
  }

  function abrirWiki() {
    var html = seletorModos('wiki') +
      '<section class="painel"><span class="sobrancelha">Consulta rápida</span><h2>O que você procura?</h2>' +
      '<div class="campo-valor wiki-busca"><label for="wiki-busca">Busque em lições, caminhos de menu e glossário (ou aperte <span class="kbd">Shift</span>)</label>' +
      '<input id="wiki-busca" type="text" placeholder="ex.: limite atualizações, e-cac, certificado, XML..." autocomplete="off"></div>' +
      '<ul class="busca__resultados wiki-resultados" id="wiki-resultados"></ul></section>';

    C.modulos.forEach(function (m) {
      var itens = '';
      for (var n = 1; n <= m.total; n++) {
        var id = m.id + '-L' + n;
        var lic = C.licoes[id];
        itens += '<li><a class="licao-item" href="#/wiki/' + id + '">' +
          '<span class="licao-item__id">' + id + '</span>' +
          '<span class="licao-item__titulo">' + esc(lic.titulo) + '</span>' +
          '<span class="licao-item__meta">' + lic.tempo + ' min</span></a></li>';
      }
      html += '<section class="painel modulo"><h2><span class="cartao__num">' + m.id + '</span> ' + esc(m.nome) + '</h2>' +
        '<ul class="trilha-lista">' + itens + '</ul></section>';
    });

    html += '<section class="painel" id="glossario"><span class="sobrancelha">Glossário</span><h2>' + C.glossario.length + ' termos</h2>' +
      C.glossario.map(function (g) {
        return '<p class="licao__p glossario__termo"><strong>' + esc(g.termo) + '</strong> — ' + inline(g.definicao) + '</p>';
      }).join('') + '</section>';

    visaoEl.innerHTML = html;
    animar();

    var campo = document.getElementById('wiki-busca');
    campo.addEventListener('input', function () { renderWikiResultados(campo.value); });
  }

  function renderWikiResultados(q) {
    var ul = document.getElementById('wiki-resultados');
    if (!ul) return;
    if (!q.trim()) { ul.innerHTML = ''; return; }
    var tokens = normalizar(q).split(/[^a-z0-9]+/).filter(function (t) { return t.length > 1; });
    var achados = buscarTermos(q).slice(0, 12);
    if (!achados.length) {
      ul.innerHTML = '<li class="busca__vazio">Não consta nos vídeos. Tente outra palavra (ex.: guias, certificado, XML, WhatsApp).</li>';
      return;
    }
    ul.innerHTML = achados.map(function (r) {
      var item = r.item;
      var selo = item.tipo === 'glossario' ? '<span class="selo-breve">Glossário</span>' : '<span class="selo-breve">' + item.id + '</span>';
      var dados = item.tipo === 'licao'
        ? ' data-licao="' + item.id + '" data-alvo="' + secaoDoTermo(C.licoes[item.id], tokens) + '"'
        : ' data-termo-busca="' + esc(item.titulo) + '"';
      return '<li class="busca__item busca__item--clicavel"' + dados + '>' + selo +
        '<strong>' + esc(item.titulo) + '</strong>' +
        '<span class="busca__trecho">' + esc(trecho(item, tokens)) + '</span></li>';
    }).join('');

    ul.querySelectorAll('[data-licao]').forEach(function (li) {
      li.addEventListener('click', function () {
        alvoBusca = li.getAttribute('data-alvo');
        location.hash = '#/wiki/' + li.getAttribute('data-licao');
      });
    });
    ul.querySelectorAll('[data-termo-busca]').forEach(function (li) {
      li.addEventListener('click', function () {
        var termo = li.getAttribute('data-termo-busca');
        var painel = document.getElementById('glossario');
        if (!painel) return;
        var alvoEl = null;
        painel.querySelectorAll('.glossario__termo').forEach(function (el) {
          if (!alvoEl && normalizar(el.textContent).indexOf(normalizar(termo)) === 0) alvoEl = el;
        });
        if (alvoEl) {
          alvoEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          alvoEl.classList.add('destaque-busca');
          setTimeout(function () { alvoEl.classList.remove('destaque-busca'); }, 2400);
        }
      });
    });
  }

  function abrirWikiLicao(id) {
    var lic = C.licoes[id];
    if (!lic) { location.hash = '#/wiki'; return; }
    var nomeModulo = (C.modulos.find(function (m) { return m.id === lic.modulo; }) || {}).nome || '';
    var html = '<nav class="voltar-topo" style="margin:14px 0 0" aria-label="Voltar"><a class="voltar-topo" href="#/wiki">&larr; Wiki</a></nav>' +
      '<section class="painel licao__cabeca"><span class="sobrancelha">' + esc(nomeModulo) + ' · ' + id + '</span>' +
      '<h2 class="licao__titulo">' + esc(lic.titulo) + '</h2>' +
      '<span class="vigencia">' + lic.tempo + ' min de leitura · modo consulta</span></section>';
    lic.secoes.forEach(function (s) {
      html += '<article class="painel secao-licao" data-secao="' + s.id + '">' +
        s.blocos.map(renderBloco).join('') +
        '<div class="acoes"><a class="botao botao--discreto" href="#/licao/' + id + '">Fazer esta lição com XP →</a>' +
        '<button type="button" class="botao botao--discreto" data-reportar="' + s.id + '">⚠️ Isso está diferente no sistema</button></div>' +
        '</article>';
    });
    visaoEl.innerHTML = html;
    animar();
    visaoEl.querySelectorAll('.chip-caminho').forEach(function (chip) {
      chip.addEventListener('click', function (ev) {
        ev.preventDefault();
        if (navigator.clipboard) navigator.clipboard.writeText(chip.getAttribute('data-copia'));
        toast('Caminho copiado');
      });
    });
    ligarReportes(visaoEl, id);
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

  function ligarReportes(scopeEl, licaoId) {
    scopeEl.querySelectorAll('[data-reportar]').forEach(function (botao) {
      botao.addEventListener('click', function () {
        var sid = botao.getAttribute('data-reportar');
        var artigo = botao.closest('.secao-licao');
        var existente = artigo.querySelector('.reporte-form');
        if (existente) { existente.remove(); return; }
        var form = document.createElement('div');
        form.className = 'reporte-form';
        form.innerHTML = '<p class="licao__p">O que está diferente? Fica salvo no seu navegador e dá pra exportar no Perfil.</p>' +
          '<textarea class="reporte__texto" rows="3" placeholder="ex.: o botão se chama X, o caminho na verdade é Y..."></textarea>' +
          '<div class="acoes"><button type="button" class="botao botao--verde" data-registrar>Registrar</button>' +
          '<button type="button" class="botao botao--discreto" data-cancelar>Cancelar</button></div>';
        artigo.appendChild(form);
        form.querySelector('[data-cancelar]').addEventListener('click', function () { form.remove(); });
        form.querySelector('[data-registrar]').addEventListener('click', function () {
          var texto = form.querySelector('.reporte__texto').value.trim();
          if (!texto) return;
          var pp = carregar();
          pp.relatorios.push({ licao: licaoId, secao: sid, comentario: texto, data: hojeISO() });
          salvar(pp);
          if (pp.relatorios.length >= 3) garantirConquista('cacador', 'Caçador de Dúvidas', pp);
          form.remove();
          botao.textContent = '✓ Reportado — obrigado!';
          botao.disabled = true;
          toast('Dúvida registrada');
        });
      });
    });
  }

  function abrirPerfil() {
    var p = carregar();
    var nv = nivel(p.xp);
    var html = '<nav class="voltar-topo" style="margin:14px 0 0" aria-label="Voltar"><a class="voltar-topo" href="#/trilha">&larr; Trilha</a></nav>' +
      '<section class="painel"><span class="sobrancelha">Perfil</span><h2>Seu progresso</h2>' +
      '<div class="resultado"><span class="resultado__rotulo">⚡ ' + p.xp + ' XP</span>' +
      '<div class="resultado__valor">' + nv.nome + '</div>' +
      (nv.proximo ? '<p class="resultado__total">Faltam <strong>' + (nv.proximo.xp - p.xp) + ' XP</strong> para ' + nv.proximo.nome + '</p>' : '<p class="resultado__total">Nível máximo!</p>') +
      '<div class="barra"><div class="barra__fill" style="width:' + nv.pct + '%"></div></div>' +
      '<p class="resultado__total">🔥 Sequência: <strong>' + p.sequencia + ' ' + (p.sequencia === 1 ? 'dia' : 'dias') + '</strong></p></div>' +
      '<h3>Conquistas</h3><div>' +
      CONQUISTAS.map(function (c) {
        var tem = p.conquistas.indexOf(c.id) !== -1;
        return '<span class="conquista' + (tem ? '' : ' conquista--pendente') + '">' + (tem ? '🏅 ' : '') + esc(c.nome) + ' · ' + esc(c.descricao) + '</span>';
      }).join('') +
      C.modulos.map(function (m) {
        var tem = p.conquistas.indexOf(m.id) !== -1;
        var cs = p['chefões'][m.id];
        return '<span class="conquista' + (tem ? '' : ' conquista--pendente') + '">' + (tem ? '🏆 ' : '') + m.id + ' · ' + esc(m.nome) + (cs ? ' · melhor ' + cs.melhor + '%' : '') + '</span>';
      }).join('') + '</div>' +
      '<h3>Placar local</h3>' +
      '<div class="campo-valor"><label for="nome-placar">Seu nome (só no seu navegador)</label>' +
      '<input id="nome-placar" type="text" maxlength="40" value="' + esc(p.nome) + '" placeholder="ex.: Ednay"></div>' +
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

    html += '<h3>Isso está diferente no sistema</h3>' +
      (p.relatorios.length
        ? '<ul class="licao__lista licao__lista--solta">' + p.relatorios.map(function (r) {
            return '<li><strong>' + r.licao + ' · ' + r.secao + '</strong> (' + r.data + '): ' + esc(r.comentario) + '</li>';
          }).join('') + '</ul>' +
          '<div class="acoes"><button type="button" class="botao botao--verde" id="exportar-reportes">Exportar em .md</button>' +
          '<button type="button" class="botao botao--discreto" id="apagar-reportes">Apagar relatórios</button></div>'
        : '<p class="licao__p">Nada reportado ainda. O botão "⚠️ Isso está diferente no sistema" fica no fim de cada seção de lição.</p>') +
      '<h3>Preferências</h3>' +
      '<div class="acoes"><label class="item-check' + (p.modoLivre ? ' item-check--feito' : '') + '">' +
      '<input type="checkbox" id="modo-livre"' + (p.modoLivre ? ' checked' : '') + '>' +
      '<span class="item-check__caixa" aria-hidden="true"></span>' +
      '<span class="item-check__texto">Pular lições por conta própria</span></label></div>' +
      '<div class="acoes">' +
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

    document.getElementById('nome-placar').addEventListener('change', function (e) {
      var pp = carregar();
      pp.nome = e.target.value.slice(0, 40);
      salvar(pp);
    });

    var btnExportarRep = document.getElementById('exportar-reportes');
    if (btnExportarRep) btnExportarRep.addEventListener('click', function () {
      var pp = carregar();
      var corpo = '# Isso está diferente no sistema — Academia Hubstrom\n\n' +
        '_Gerado em ' + hojeISO() + '. Corrija o hubstrom.md e rode `node scripts/gerar-conteudo.js`._\n\n' +
        pp.relatorios.map(function (r) {
          return '## ' + r.licao + ' · seção ' + r.secao + ' (' + r.data + ')\n\n> ' + r.comentario.replace(/\n/g, '\n> ') + '\n';
        }).join('\n');
      var blob = new Blob([corpo], { type: 'text/markdown' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'hubstrom-diferencas.md';
      a.click();
      URL.revokeObjectURL(a.href);
      toast('Relatórios exportados em .md');
    });

    var btnApagarRep = document.getElementById('apagar-reportes');
    if (btnApagarRep) btnApagarRep.addEventListener('click', function () {
      var pp = carregar();
      pp.relatorios = [];
      salvar(pp);
      abrirPerfil();
      toast('Relatórios apagados');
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
    ORDEM.forEach(function (id) {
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
    var pb = carregar();
    pb.contadores = pb.contadores || { onde: 0, buscas: 0 };
    pb.contadores.buscas = (pb.contadores.buscas || 0) + 1;
    salvar(pb);
    if (pb.contadores.buscas >= 20) garantirConquista('consultor', 'Consultor', pb);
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
      return '<li class="busca__item' + (i === 0 ? ' busca__item--ativo' : '') + ' busca__item--clicavel"' + (clicavel ? ' data-licao="' + item.id + '" data-alvo="' + secaoDoTermo(C.licoes[item.id], tokens) + '"' : '') + '>' +
        selo + '<strong>' + esc(item.titulo) + '</strong>' +
        '<span class="busca__trecho">' + esc(trecho(item, tokens)) + '</span></li>';
    }).join('');
    ul.querySelectorAll('[data-licao]').forEach(function (li) {
      li.addEventListener('click', function () {
        alvoBusca = li.getAttribute('data-alvo');
        var id = li.getAttribute('data-licao');
        fecharBusca();
        if (modoAtual === 'wiki') {
          var destinoWiki = '#/wiki/' + id;
          if (location.hash === destinoWiki) abrirWikiLicao(id);
          else location.hash = destinoWiki;
        } else {
          var destino = '#/licao/' + id;
          if (location.hash === destino) abrirLicao(id);
          else location.hash = destino;
        }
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

  var modoAtual = 'wiki';

  function definirModo(m) {
    modoAtual = m;
    hudEl.hidden = (m === 'wiki');
  }

  function rotear() {
    var h = location.hash || '#/';
    var m = h.match(/^#\/licao\/(P\d-L\d+)/);
    if (m) { definirModo('jogo'); abrirLicao(m[1]); return; }
    var mc = h.match(/^#\/chefao\/(P\d)/);
    if (mc) { definirModo('jogo'); abrirChefao(mc[1]); return; }
    if (h.indexOf('#/revisao') === 0) { definirModo('jogo'); abrirRevisao(); return; }
    if (h.indexOf('#/perfil') === 0) { definirModo('jogo'); abrirPerfil(); return; }
    if (h.indexOf('#/trilha') === 0) { definirModo('jogo'); abrirTrilha(); return; }
    var mw = h.match(/^#\/wiki\/(P\d-L\d+)/);
    if (mw) { definirModo('wiki'); abrirWikiLicao(mw[1]); return; }
    definirModo('wiki');
    abrirWiki();
  }

  window.addEventListener('hashchange', rotear);

  atualizarHud();
  rotear();
})();
