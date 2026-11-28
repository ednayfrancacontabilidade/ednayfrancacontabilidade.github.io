(function (root) {
  const REGRAS_DAS_MEI = [
    {
      vigencia_inicio: '2026-01-01',
      vigencia_fim: '2026-12-31',
      salario_minimo: null,
      percentual_inss: 5,
      irpj: 1,
      icms: 5,
      iss: 5,
      status: 'pendente',
      fonte: null,
      revisado_por: null,
      revisado_em: null
    }
  ];

  root.REGRAS_DAS_MEI = REGRAS_DAS_MEI;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { REGRAS_DAS_MEI };
  }
})(typeof window !== 'undefined' ? window : globalThis);
