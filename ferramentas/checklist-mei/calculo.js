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

  function calcularProgresso(marcados, regra) {
    if (!regra) return { pendente: true };
    if (regra.status !== 'validado' && regra.status !== 'pendente_validacao') return { pendente: true };

    var itens = [];
    regra.fases.forEach(function (f) { itens = itens.concat(f.itens); });
    var total = itens.length;

    var conjunto = {};
    (marcados || []).forEach(function (id) { conjunto[id] = true; });

    var feitos = 0;
    itens.forEach(function (item) { if (conjunto[item.id]) feitos++; });

    var porFase = regra.fases.map(function (f) {
      var ok = f.itens.filter(function (item) { return conjunto[item.id]; }).length;
      return { titulo: f.titulo, feitos: ok, total: f.itens.length };
    });

    return {
      pendente: false,
      em_conferencia: regra.status === 'pendente_validacao',
      total: total,
      feitos: feitos,
      pct: total ? Math.round(feitos / total * 1000) / 10 : 0,
      porFase: porFase,
      completo: total > 0 && feitos === total
    };
  }

  var api = {
    calcularProgresso: calcularProgresso,
    regraVigenteEm: regraVigenteEm,
    situacaoRegra: situacaoRegra
  };

  root.CalculoChecklistMei = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
