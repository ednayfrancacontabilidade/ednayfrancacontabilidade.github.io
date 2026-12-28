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

  function calcularDasMei(atividade, regra) {
    if (!regra) return { pendente: true };
    if (regra.status !== 'validado' && regra.status !== 'pendente_validacao') return { pendente: true };
    if (regra.salario_minimo == null) return { pendente: true };

    function centavos(n) { return Math.round(n * 100) / 100; }

    var caminhoneiro = atividade === 'caminhoneiro';
    var percentual = caminhoneiro ? regra.percentual_inss_caminhoneiro : regra.percentual_inss;
    var rotuloInss = caminhoneiro
      ? 'INSS (' + regra.percentual_inss_caminhoneiro + '% do salário mínimo)'
      : 'INSS (' + regra.percentual_inss + '% do salário mínimo)';

    var componentes = [
      { nome: rotuloInss, valor: centavos(regra.salario_minimo * percentual / 100) }
    ];
    if (atividade === 'comercio' || atividade === 'ambos') {
      componentes.push({ nome: 'ICMS (fixo)', valor: centavos(regra.icms) });
    }
    if (atividade === 'servicos' || atividade === 'ambos') {
      componentes.push({ nome: 'ISS (fixo)', valor: centavos(regra.iss) });
    }
    if (caminhoneiro) {
      componentes.push({ nome: 'ICMS (fixo, transporte de cargas)', valor: centavos(regra.icms) });
    }
    if (regra.cbs != null) {
      componentes.push({ nome: 'CBS (fixo)', valor: Number(regra.cbs) });
    }
    if (regra.ibs != null) {
      componentes.push({ nome: 'IBS (fixo)', valor: Number(regra.ibs) });
    }

    var mensal = centavos(componentes.reduce(function (s, c) { return s + c.valor; }, 0));

    return {
      pendente: false,
      em_conferencia: regra.status === 'pendente_validacao',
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
