(function (root) {
  function regraVigenteEm(dataISO, regras) {
    return regras.find(function (r) {
      return r.vigencia_inicio <= dataISO && dataISO <= r.vigencia_fim;
    }) || null;
  }

  function situacaoRegra(dataISO, regras) {
    var vigente = regraVigenteEm(dataISO, regras);
    if (vigente) {
      return { estado: vigente.status === 'validado' ? 'valida' : 'pendente', regra: vigente };
    }
    var passada = regras.some(function (r) { return r.vigencia_fim < dataISO; });
    return { estado: passada ? 'expirada' : 'sem-regra', regra: null };
  }

  function calcularDasMei(atividade, regra) {
    if (!regra || regra.status !== 'validado' || regra.salario_minimo == null) {
      return { pendente: true };
    }

    function centavos(n) { return Math.round(n * 100) / 100; }

    var componentes = [
      { nome: 'INSS/CPRB (' + regra.percentual_inss + '% do salário mínimo)', valor: centavos(regra.salario_minimo * regra.percentual_inss / 100) },
      { nome: 'IRPJ (fixo)', valor: centavos(regra.irpj) }
    ];
    if (atividade === 'comercio' || atividade === 'ambos') {
      componentes.push({ nome: 'ICMS (fixo)', valor: centavos(regra.icms) });
    }
    if (atividade === 'servicos' || atividade === 'ambos') {
      componentes.push({ nome: 'ISS (fixo)', valor: centavos(regra.iss) });
    }

    var mensal = centavos(componentes.reduce(function (s, c) { return s + c.valor; }, 0));

    return {
      pendente: false,
      atividade: atividade,
      componentes: componentes,
      mensal: mensal,
      anual: centavos(mensal * 12),
      vigencia_inicio: regra.vigencia_inicio,
      vigencia_fim: regra.vigencia_fim,
      revisado_por: regra.revisado_por
    };
  }

  var api = {
    calcularDasMei: calcularDasMei,
    regraVigenteEm: regraVigenteEm,
    situacaoRegra: situacaoRegra
  };

  root.CalculoDasMei = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
