/* Ednay França Contabilidade — Raio-X 2027.
   Usa somente valores das regras em conteudo/regras/*.json (editáveis no CMS),
   marca regras pendentes como "em conferência" e nunca pede dados pessoais. */
(function () {
  'use strict';

  var CHAVE = 'efc:raiox';
  var STATUS = { passo: 0, respostas: {}, pronto: false };

  function txt(v) { return String(v == null ? '' : v); }
  function moeda(n) {
    return 'R$ ' + Number(n).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function moedaCurta(n) {
    return 'R$ ' + Number(n).toLocaleString('pt-BR', { maximumFractionDigits: 0 });
  }
  function evento(nome, dados) {
    if (window.EFCMetrica && window.EFCMetrica.evento) window.EFCMetrica.evento(nome, dados || {});
  }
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

  function calcularDas(atividade, regra) {
    if (!regra || regra.salario_minimo == null) return null;
    var salario = Number(regra.salario_minimo);
    var inss = (atividade === 'caminhoneiro' ? regra.percentual_inss_caminhoneiro : regra.percentual_inss) || 5;
    var centavos = function (n) { return Math.round(n * 100) / 100; };
    var valor = centavos(salario * inss / 100);
    if (atividade === 'comercio' || atividade === 'ambos' || atividade === 'caminhoneiro') valor += Number(regra.icms || 0);
    if (atividade === 'servicos' || atividade === 'ambos') valor += Number(regra.iss || 0);
    valor += Number(regra.cbs || 0) + Number(regra.ibs || 0);
    return centavos(valor);
  }

  function atividadeDaOpcao(opcao) {
    if (opcao === 'Vendo produtos') return 'comercio';
    if (opcao === 'Presto serviços') return 'servicos';
    return 'ambos';
  }

  function iniciar(textos, regras) {
    var perguntas = ['momento', 'atividade', 'faturamento', 'empregados', 'preocupacao'];
    var caixaPerguntas = document.getElementById('raiox-perguntas');
    var fichaLista = document.getElementById('raiox-ficha-lista');
    var resultadoEl = document.getElementById('raiox-resultado');
    var resultadoMobile = document.getElementById('raiox-resultado-mobile');
    var progressoTexto = document.getElementById('raiox-progresso-texto');
    var barra = document.getElementById('raiox-barra-preenchimento');
    var recomecar = document.getElementById('raiox-recomecar');
    var respondidas = 0;

    txt(textos.selo) && (document.getElementById('raiox-selo').textContent = textos.selo);
    txt(textos.titulo) && (document.getElementById('raiox-titulo').textContent = textos.titulo);
    txt(textos.texto) && (document.getElementById('raiox-texto').textContent = textos.texto);

    var r2026 = regraPorAno(regras.meiParaMe, '2026');
    var r2027 = regraPorAno(regras.meiParaMe, '2027');
    var das2027 = regraPorAno(regras.dasMei, '2027');

    var cartoes = {};

    function marcarPasso() {
      var mobile = window.matchMedia('(max-width: 720px)').matches;
      if (mobile) {
        Object.keys(cartoes).forEach(function (chave, indice) {
          cartoes[chave].classList.toggle('ativa', indice === STATUS.passo);
        });
      } else {
        Object.keys(cartoes).forEach(function (chave) { cartoes[chave].classList.add('ativa'); });
      }
      progressoTexto.textContent = respondidas + ' de 5 respondidas' + (STATUS.pronto ? ' · Raio-X pronto' : '');
      barra.style.width = (respondidas / 5 * 100) + '%';
    }

    function escolher(chave, valor) {
      STATUS.respostas[chave] = valor;
      if (STATUS.passo < perguntas.length - 1) STATUS.passo += 1;
      respondidas = perguntas.filter(function (p) { return STATUS.respostas[p] != null; }).length;
      evento('raiox_passo_' + (perguntas.indexOf(chave) + 1), { campo: chave });
      atualizarFicha();
      marcarPasso();
      if (respondidas === 5 && !STATUS.pronto) {
        STATUS.pronto = true;
        evento('raiox_fim');
        mostrarResultado();
      }
      try { localStorage.setItem(CHAVE, JSON.stringify(STATUS)); } catch (e) { /* modo privado */ }
      recomecar.hidden = respondidas === 0;
      var ativa = cartoes[perguntas[STATUS.passo]] || cartoes[perguntas[perguntas.length - 1]];
      if (window.matchMedia('(max-width: 720px)').matches && ativa) {
        ativa.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    function montarBotoes(cartao, chave, opcoes) {
      var grupo = criar('div', 'raiox__opcoes');
      opcoes.forEach(function (opcao) {
        var b = criar('button', 'raiox__opcao', opcao);
        b.type = 'button';
        b.addEventListener('click', function () { escolher(chave, opcao); });
        grupo.appendChild(b);
      });
      cartao.appendChild(grupo);
    }

    perguntas.forEach(function (chave, indice) {
      var cartao = criar('section', 'raiox__pergunta' + (indice === 0 ? ' ativa' : ''));
      cartao.setAttribute('data-passo', String(indice));
      var titulo = criar('h2', null, (textos.perguntas && textos.perguntas[chave]) || chave);
      cartao.appendChild(titulo);

      if (chave === 'faturamento') {
        var valor = typeof STATUS.respostas.faturamento === 'number' ? STATUS.respostas.faturamento : 0;
        var visor = criar('strong', 'raiox__valor', moedaCurta(valor) + ' / mês');
        var controles = criar('div', 'raiox__regra-controles');
        var menos = criar('button', 'botao botao--discreto', '− R$ 5 mil');
        menos.type = 'button';
        var mais = criar('button', 'botao botao--discreto', '+ R$ 5 mil');
        mais.type = 'button';
        var range = document.createElement('input');
        range.type = 'range';
        range.min = '0';
        range.max = '150000';
        range.step = '5000';
        range.value = String(valor);
        range.setAttribute('aria-label', 'Faturamento mensal');
        var marcos = criar('div', 'raiox__marcos');
        if (r2026) marcos.appendChild(criar('span', null, moedaCurta(r2026.teto_mei) + ' · teto 2026'));
        if (r2027) marcos.appendChild(criar('span', null, moedaCurta(r2027.teto_mei) + ' · 2027' + (r2027.status !== 'validado' ? ' (em conferência)' : '')));
        if (r2027 && r2027.teto_2028) marcos.appendChild(criar('span', null, moedaCurta(r2027.teto_2028) + ' · 2028'));

        function atualizar(v) {
          STATUS.respostas.faturamento = v;
          visor.textContent = moedaCurta(v) + ' / mês';
          range.value = String(v);
          return v;
        }
        menos.addEventListener('click', function () { atualizar(Math.max(0, Number(range.value) - 5000)); });
        mais.addEventListener('click', function () { atualizar(Math.min(150000, Number(range.value) + 5000)); });
        range.addEventListener('input', function () { atualizar(Number(range.value)); });
        var confirmar = criar('button', 'botao botao--ouro', 'Confirmar faturamento');
        confirmar.type = 'button';
        confirmar.addEventListener('click', function () { escolher('faturamento', Number(range.value)); });

        controles.appendChild(menos);
        controles.appendChild(visor);
        controles.appendChild(mais);
        cartao.appendChild(controles);
        cartao.appendChild(range);
        cartao.appendChild(marcos);
        cartao.appendChild(confirmar);
        if (valor) atualizar(valor);
      } else {
        montarBotoes(cartao, chave, (textos.opcoes && textos.opcoes[chave]) || []);
      }

      var navegacao = criar('div', 'raiox__navegacao');
      if (indice > 0) {
        var voltar = criar('button', 'raiox__voltar', '← Voltar');
        voltar.type = 'button';
        voltar.addEventListener('click', function () { STATUS.passo = Math.max(0, indice - 1); marcarPasso(); });
        navegacao.appendChild(voltar);
      }
      navegacao.appendChild(criar('span', 'raiox__pular', 'Pular e ver o site'));
      cartao.appendChild(navegacao);
      cartoes[chave] = cartao;
      caixaPerguntas.appendChild(cartao);
    });

    function linhaFicha(rotulo, valor) {
      var dt = criar('dt', null, rotulo);
      var dd = criar('dd', null, valor || '—');
      fichaLista.appendChild(dt);
      fichaLista.appendChild(dd);
    }

    function atualizarFicha() {
      fichaLista.textContent = '';
      perguntas.forEach(function (chave) {
        var v = STATUS.respostas[chave];
        var texto = v == null ? '—' : (chave === 'faturamento' ? moedaCurta(v) + ' / mês' : String(v));
        linhaFicha((textos.perguntas && textos.perguntas[chave]) || chave, texto);
      });
    }

    function resumoWhatsapp() {
      var r = STATUS.respostas;
      var partes = ['Olá, Ednay! Fiz o Raio-X no site.'];
      if (r.momento) partes.push('Meu momento: ' + r.momento.toLowerCase() + '.');
      if (r.atividade) partes.push('Atividade: ' + r.atividade.toLowerCase() + '.');
      if (r.faturamento != null) partes.push('Faturo cerca de ' + moedaCurta(r.faturamento) + ' por mês.');
      if (r.empregados) partes.push('Equipe: ' + r.empregados.toLowerCase() + '.');
      if (r.preocupacao) partes.push('Minha preocupação: ' + r.preocupacao.toLowerCase() + '.');
      partes.push('Quero saber o que muda para mim em 2027.');
      return partes.join(' ');
    }

    function mostrarResultado() {
      var r = STATUS.respostas;
      var cartoesResultado = [];
      var anual = Number(r.faturamento || 0) * 12;
      var teto26 = r2026 ? Number(r2026.teto_mei) : null;
      var teto27 = r2027 ? Number(r2027.teto_mei) : null;
      var previa = r2027 && r2027.status !== 'validado';

      var situacao = 'Veja abaixo o que muda conforme as regras vigentes.';
      if (teto26 && anual <= teto26) situacao = 'Pelo faturamento informado, você está dentro do teto de 2026 (' + moedaCurta(teto26) + '/ano).';
      else if (teto27 && anual <= teto27) situacao = 'Seu faturamento anual fica acima do teto de 2026 e dentro do teto previsto para 2027 (' + moedaCurta(teto27) + '/ano)' + (previa ? ', ainda em conferência' : '') + '.';
      else if (teto27) situacao = 'Seu faturamento anual passa do teto previsto para 2027 (' + moedaCurta(teto27) + '/ano)' + (previa ? ', ainda em conferência' : '') + '. Vale conversar com a Ednay sobre o enquadramento.';
      cartoesResultado.push({ titulo: 'Sua situação', texto: situacao });

      var mudancas = [];
      if (teto27) mudancas.push('Teto do MEI em 2027: ' + moedaCurta(teto27) + '/ano' + (previa ? ' (em conferência)' : ''));
      var das = calcularDas(atividadeDaOpcao(r.atividade), das2027);
      if (das != null) mudancas.push('DAS previsto para sua atividade em 2027: ' + moeda(das) + '/mês' + (das2027 && das2027.status !== 'validado' ? ' (prévia em conferência)' : ''));
      if (!mudancas.length) mudancas.push('As regras de 2027 estão sendo conferidas pelo escritório.');
      cartoesResultado.push({ titulo: 'O que muda em 2027', texto: mudancas.join(' · ') });

      var prazos = ['DAS: vence todo dia 20.', 'Declaração anual (DASN-SIMEI): janeiro do ano seguinte.'];
      if (r.empregados === '2 ou mais' && r2027 && r2027.empregados_mei_2027) {
        prazos.push('A regra prevista de até ' + r2027.empregados_mei_2027 + ' empregados para o MEI em 2027 está em conferência — confirme seu caso com a Ednay.');
      }
      cartoesResultado.push({ titulo: 'Seu próximo prazo', texto: prazos.join(' ') });

      var resumo = resumoWhatsapp();
      function montarCartoes() {
        [resultadoEl, resultadoMobile].forEach(function (destino) {
          destino.textContent = '';
          cartoesResultado.forEach(function (item) {
            var c = criar('div', 'raiox__resultado-card');
            c.appendChild(criar('h3', null, item.titulo));
            c.appendChild(criar('p', null, item.texto));
            destino.appendChild(c);
          });
          var contato = criar('div', 'raiox__resultado-card raiox__contato');
          contato.appendChild(criar('h3', null, 'Fale com a Ednay'));
          contato.appendChild(criar('p', 'raiox__aviso-privacidade', 'Confira a mensagem antes de enviar. Nunca pedimos CPF, senha gov.br ou documentos pelo site.'));
          var caixa = criar('p', 'raiox__resumo', resumo);
          contato.appendChild(caixa);
          var acoes = criar('div', 'raiox__acoes');
          var link = criar('a', 'botao botao--ouro', 'Enviar resumo no WhatsApp →');
          link.href = 'https://wa.me/5581984474821?text=' + encodeURIComponent(resumo);
          link.target = '_blank';
          link.rel = 'noopener';
          link.setAttribute('data-ed-mensagem', 'raiox');
          acoes.appendChild(link);
          var copiar = criar('button', 'botao botao--discreto', 'Copiar resumo');
          copiar.type = 'button';
          copiar.addEventListener('click', function () {
            if (navigator.clipboard) navigator.clipboard.writeText(resumo).then(function () { copiar.textContent = 'Copiado ✓'; });
          });
          acoes.appendChild(copiar);
          contato.appendChild(acoes);
          destino.appendChild(contato);
        });
        resultadoEl.hidden = false;
        resultadoMobile.hidden = false;
      }
      montarCartoes();
    }

    recomecar.addEventListener('click', function () {
      STATUS = { passo: 0, respostas: {}, pronto: false };
      respondidas = 0;
      try { localStorage.removeItem(CHAVE); } catch (e) { /* modo privado */ }
      resultadoEl.hidden = true;
      resultadoMobile.hidden = true;
      atualizarFicha();
      marcarPasso();
    });

    try {
      var salvo = JSON.parse(localStorage.getItem(CHAVE) || 'null');
      if (salvo && salvo.respostas) {
        STATUS.respostas = salvo.respostas;
        STATUS.passo = salvo.passo || 0;
        STATUS.pronto = !!salvo.pronto;
        respondidas = perguntas.filter(function (p) { return STATUS.respostas[p] != null; }).length;
        if (STATUS.respostas.faturamento != null && cartoes.faturamento) {
          var rangeSalvo = cartoes.faturamento.querySelector('input[type="range"]');
          var visorSalvo = cartoes.faturamento.querySelector('.raiox__valor');
          if (rangeSalvo) rangeSalvo.value = String(STATUS.respostas.faturamento);
          if (visorSalvo) visorSalvo.textContent = moedaCurta(STATUS.respostas.faturamento) + ' / mês';
        }
        if (STATUS.pronto) mostrarResultado();
      }
    } catch (e) { /* ignora rascunho inválido */ }

    atualizarFicha();
    marcarPasso();
    recomecar.hidden = respondidas === 0;
    evento('raiox_inicio');
    window.addEventListener('resize', marcarPasso);
  }

  Promise.all([
    carregar('raiox'),
    carregar('regras/mei-para-me-2026'),
    carregar('regras/mei-para-me-2027'),
    carregar('regras/das-mei-2027')
  ]).then(function (d) {
    if (!d[0]) return;
    iniciar(d[0], {
      meiParaMe: [d[1], d[2]].filter(Boolean),
      dasMei: [d[3]].filter(Boolean)
    });
  });
})();
