(function (root) {
  function regraVigenteEm(dataISO, regras) {
    return regras.find(function (r) {
      return r.vigencia_inicio <= dataISO && dataISO <= r.vigencia_fim;
    }) || null;
  }

  function situacaoRegra(dataISO, regras) {
    var vigente = regraVigenteEm(dataISO, regras);
    if (vigente) {
      if (vigente.status === 'validado') return { estado: 'valida', regra: vigente };
      if (vigente.status === 'pendente_validacao') return { estado: 'previa', regra: vigente };
      return { estado: 'pendente', regra: vigente };
    }
    var passada = regras.some(function (r) { return r.vigencia_fim < dataISO; });
    return { estado: passada ? 'expirada' : 'sem-regra', regra: null };
  }

  function simularMeiParaMe(faturamentoMensal, regra) {
    if (!regra) return { pendente: true };
    if (regra.status !== 'validado' && regra.status !== 'pendente_validacao') return { pendente: true };
    if (regra.teto_mei == null) return { pendente: true };

    var mensal = Number(faturamentoMensal);
    if (!isFinite(mensal) || mensal < 0) return { invalido: true };

    function centavos(n) { return Math.round(n * 100) / 100; }

    if (regra.limite_simulacao_mensal != null && mensal > regra.limite_simulacao_mensal) {
      return { acima_limite: true, mensal: centavos(mensal) };
    }

    var anual = centavos(mensal * 12);
    var tetoExcesso = centavos(regra.teto_mei * (1 + (regra.margem_excesso_pct || 0) / 100));

    var estado;
    if (anual <= regra.teto_mei) estado = 'dentro';
    else if (anual <= tetoExcesso) estado = 'atencao';
    else estado = 'estourou';

    return {
      pendente: false,
      em_conferencia: regra.status === 'pendente_validacao',
      mensal: centavos(mensal),
      anual: anual,
      estado: estado,
      teto: regra.teto_mei,
      teto_excesso: tetoExcesso,
      diferenca: centavos(anual - regra.teto_mei),
      pct_teto: Math.round(anual / regra.teto_mei * 1000) / 10,
      pct_teto_2027: regra.teto_2027 ? Math.round(anual / regra.teto_2027 * 1000) / 10 : null,
      teto_2027: regra.teto_2027,
      teto_2028: regra.teto_2028,
      teto_me: regra.teto_me_simples
    };
  }

  function sanitizarEntrada(bruto, limiteCaracteres) {
    var s = String(bruto == null ? '' : bruto);
    s = s.replace(/[^\d.,]/g, '');
    s = s.replace(/[.,](?=[^.,]*[.,])/g, '');
    s = s.replace(',', '.');
    var pos = s.indexOf('.');
    if (pos !== -1) s = s.slice(0, pos + 3);
    if (limiteCaracteres) s = s.slice(0, limiteCaracteres);
    return s;
  }

  var api = {
    simularMeiParaMe: simularMeiParaMe,
    sanitizarEntrada: sanitizarEntrada,
    regraVigenteEm: regraVigenteEm,
    situacaoRegra: situacaoRegra
  };

  root.CalculoMeiParaMe = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
