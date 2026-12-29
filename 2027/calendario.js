/* Calendário 2027 por perfil e comparador MEI × ME — lê somente regras do CMS. */
(function () {
  'use strict';

  var MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
  var MESES_CURTOS = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];

  function txt(v) { return String(v == null ? '' : v); }
  function moedaCurta(n) { return 'R$ ' + Number(n).toLocaleString('pt-BR', { maximumFractionDigits: 0 }); }
  function criar(tag, classe, texto) {
    var el = document.createElement(tag);
    if (classe) el.className = classe;
    if (texto != null) el.textContent = texto;
    return el;
  }
  function carregar(nome) {
    return fetch('../conteudo/' + nome + '.json', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; });
  }
  function regraPorAno(lista, ano) {
    return (lista || []).filter(function (r) { return r && txt(r.vigencia_inicio).indexOf(ano) === 0; })[0] || null;
  }

  function montarCalendario(dados) {
    var ano = Number(dados.ano) || 2027;
    var obrigacoes = Array.isArray(dados.obrigacoes) ? dados.obrigacoes : [];
    var perfis = Array.isArray(dados.perfis) && dados.perfis.length
      ? dados.perfis
      : [{ id: 'mei', nome: 'MEI', descricao: '', em_conferencia: '' }];
    txt(dados.titulo) && (document.getElementById('cal-titulo').textContent = dados.titulo);
    txt(dados.texto) && (document.getElementById('cal-texto').textContent = dados.texto);

    var seletor = document.getElementById('perfil-seletor');
    var grade = document.getElementById('calendario-grade');
    var lista = document.getElementById('calendario-lista');
    var nota = document.getElementById('calendario-nota');
    var botaoIcs = document.getElementById('baixar-ics');
    seletor.textContent = '';

    var pedido = new URLSearchParams(window.location.search).get('perfil');
    var salvo = null;
    try { salvo = window.localStorage.getItem('efc-calendario-perfil'); } catch (e) {}
    var perfilAtual = perfis.some(function (p) { return p.id === pedido; }) ? pedido
      : (perfis.some(function (p) { return p.id === salvo; }) ? salvo : perfis[0].id);

    function desenhar() {
      var perfil = perfis.filter(function (p) { return p.id === perfilAtual; })[0] || perfis[0];
      var itens = obrigacoes.filter(function (o) {
        var permitidos = Array.isArray(o.perfis) && o.perfis.length ? o.perfis : [perfis[0].id];
        return permitidos.indexOf(perfil.id) !== -1;
      });

      seletor.textContent = '';
      perfis.forEach(function (p) {
        var b = criar('button', 'perfil-botao' + (p.id === perfil.id ? ' perfil-botao--ativo' : ''), p.nome);
        b.type = 'button';
        b.setAttribute('aria-pressed', p.id === perfil.id ? 'true' : 'false');
        if (p.descricao) b.title = p.descricao;
        b.addEventListener('click', function () {
          perfilAtual = p.id;
          try { window.localStorage.setItem('efc-calendario-perfil', p.id); } catch (e) {}
          desenhar();
        });
        seletor.appendChild(b);
      });

      grade.hidden = !itens.length;
      lista.hidden = !itens.length;
      grade.textContent = '';
      MESES.forEach(function (nome, indice) {
        var mes = criar('article', 'cal-mes');
        mes.appendChild(criar('h3', null, MESES_CURTOS[indice]));
        doMes(mes, itens.filter(function (o) {
          return Number(o.mes) === indice || (o.recorrente && o.mes == null);
        }));
        grade.appendChild(mes);
      });

      /* Mobile: "o que vence primeiro" a partir da data de hoje, na ordem do ano */
      var hoje = new Date();
      var corte = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
      var linhas = [];
      itens.forEach(function (o) {
        var mes = o.recorrente && o.mes == null ? 0 : Number(o.mes) || 0;
        var data = Number(o.dia) > 0 ? new Date(ano, mes, Number(o.dia)) : null;
        if (data && data < (ano === corte.getFullYear() ? corte : new Date(ano, 0, 1))) return;
        linhas.push({ mes: mes, dia: Number(o.dia) || 0, data: data, obrigacao: o });
      });
      linhas.sort(function (a, b) { return (a.mes - b.mes) || (a.dia - b.dia); });
      lista.textContent = '';
      linhas.forEach(function (p) {
        var linha = criar('div', 'cal-linha');
        linha.appendChild(criar('strong', null, p.data
          ? p.data.getDate() + '/' + String(p.data.getMonth() + 1).padStart(2, '0') + '/' + ano
          : MESES[p.mes]));
        var texto = criar('div');
        var cabeca = criar('div', 'cal-linha__topo');
        cabeca.appendChild(criar('strong', null, p.obrigacao.titulo));
        cabeca.appendChild(etiqueta(p.obrigacao));
        texto.appendChild(cabeca);
        texto.appendChild(criar('p', null, p.obrigacao.descricao || ''));
        linha.appendChild(texto);
        lista.appendChild(linha);
      });

      var comData = itens.filter(function (o) { return Number(o.dia) > 0; });
      botaoIcs.disabled = !comData.length;
      nota.textContent = '';
      if (!itens.length) {
        nota.appendChild(criar('p', 'cal-nota-aviso', txt(perfil.em_conferencia) ||
          'As obrigações deste perfil ainda estão em conferência — fale com a Ednay antes de pagar ou declarar.'));
        var link = criar('a', 'botao botao--ouro', 'Falar com a Ednay no WhatsApp →');
        link.href = 'https://wa.me/5581984474821';
        link.target = '_blank';
        link.rel = 'noopener';
        nota.appendChild(link);
      }
    }

    function etiqueta(o) {
      return criar('span', 'cal-tipo cal-tipo--' + (o.tipo === 'lembrete' ? 'lembrete' : 'prazo'),
        o.tipo === 'lembrete' ? 'Lembrete' : 'Prazo');
    }

    function doMes(mes, itens) {
      itens.forEach(function (o) {
        var tag = criar('div', 'cal-item');
        var topo = criar('div', 'cal-item__topo');
        topo.appendChild(criar('strong', null, o.dia ? 'Dia ' + o.dia : 'No mês'));
        topo.appendChild(etiqueta(o));
        tag.appendChild(topo);
        tag.appendChild(criar('span', null, o.titulo));
        mes.appendChild(tag);
      });
      if (!itens.length) mes.appendChild(criar('span', 'cal-vazio', '—'));
    }

    botaoIcs.addEventListener('click', function () {
      var perfil = perfis.filter(function (p) { return p.id === perfilAtual; })[0] || perfis[0];
      var itens = obrigacoes.filter(function (o) {
        var permitidos = Array.isArray(o.perfis) && o.perfis.length ? o.perfis : [perfis[0].id];
        return permitidos.indexOf(perfil.id) !== -1 && Number(o.dia) > 0;
      });
      var linhasIcs = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Ednay Franca Contabilidade//Calendario ' + ano + '//PT'];
      itens.forEach(function (o, i) {
        var mes = o.recorrente && o.mes == null ? 1 : (Number(o.mes) + 1);
        var d = String(mes).padStart(2, '0') + String(Number(o.dia)).padStart(2, '0');
        linhasIcs.push('BEGIN:VEVENT');
        linhasIcs.push('UID:ednay-' + ano + '-' + perfil.id + '-' + i + '@ednayfrancacontabilidade.github.io');
        linhasIcs.push('DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z');
        linhasIcs.push('DTSTART;VALUE=DATE:' + ano + d);
        if (o.recorrente) linhasIcs.push('RRULE:FREQ=MONTHLY;BYMONTHDAY=' + Number(o.dia) + ';UNTIL=' + ano + '1231');
        linhasIcs.push('SUMMARY:' + o.titulo);
        linhasIcs.push('DESCRIPTION:' + txt(o.descricao).replace(/[\r\n,;]/g, ' '));
        linhasIcs.push('END:VEVENT');
      });
      linhasIcs.push('END:VCALENDAR');
      var blob = new Blob([linhasIcs.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'lembretes-efc-' + ano + '-' + perfil.id + '.ics';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    });

    desenhar();
  }

  function montarComparador(r26, r27) {
    var alvo = document.getElementById('comparador');
    alvo.textContent = '';
    var pendente = !r27 || r27.status !== 'validado';
    var selo = pendente ? ' (2027 em conferência)' : '';

    var linhas = [
      {
        rotulo: 'Teto anual',
        mei: (r26 && r26.teto_mei ? moedaCurta(r26.teto_mei) + ' em 2026' : '—') +
          (r27 && r27.teto_mei ? ' · ' + moedaCurta(r27.teto_mei) + ' previsto para 2027' + selo : ''),
        me: (r27 && r27.teto_me_simples ? moedaCurta(r27.teto_me_simples) + ' no Simples' : 'Conforme enquadramento — fale com a Ednay')
      },
      {
        rotulo: 'Tolerância de excesso',
        mei: (r27 && r27.margem_excesso_pct ? 'Até ' + r27.margem_excesso_pct + '% acima do teto' + selo : 'Conforme a regra vigente'),
        me: 'Não se aplica da mesma forma — avaliar caso a caso'
      },
      {
        rotulo: 'Empregados',
        mei: (r27 && r27.empregados_mei_2027 ? 'Até ' + r27.empregados_mei_2027 + ' em 2027' + selo : 'Conforme a regra vigente'),
        me: 'Sem o limite de 2 do MEI — conferir obrigações com a Ednay'
      },
      {
        rotulo: 'Guias e obrigações',
        mei: 'DAS mensal (valor por atividade) + DASN-SIMEI anual em janeiro',
        me: 'Guias e declarações do regime escolhido (Simples, Presumido ou Real)'
      },
      {
        rotulo: 'Declaração anual',
        mei: 'DASN-SIMEI, em janeiro do ano seguinte',
        me: 'Conforme as obrigações da empresa no regime'
      }
    ];

    var cabeca = criar('div', 'comp-linha comp-linha--cabeca');
    cabeca.appendChild(criar('span', null, ''));
    cabeca.appendChild(criar('strong', null, 'MEI'));
    cabeca.appendChild(criar('strong', null, 'Microempresa (ME)'));
    alvo.appendChild(cabeca);

    linhas.forEach(function (l) {
      var linha = criar('div', 'comp-linha');
      linha.appendChild(criar('strong', 'comp-rotulo', l.rotulo));
      linha.appendChild(criar('p', null, l.mei));
      linha.appendChild(criar('p', null, l.me));
      alvo.appendChild(linha);
    });

    var nota = criar('p', 'comp-nota', 'Os valores de 2027 são prévias em conferência até a validação pela Ednay. ' +
      'Para simular seu caso com o faturamento real, use o simulador MEI → ME.');
    alvo.appendChild(nota);
  }

  Promise.all([
    carregar('calendario'),
    carregar('regras/mei-para-me-2026'),
    carregar('regras/mei-para-me-2027')
  ]).then(function (d) {
    if (d[0]) montarCalendario(d[0]);
    montarComparador(regraPorAno([d[1]], '2026'), regraPorAno([d[2]], '2027'));
  });
})();
