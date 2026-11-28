(function (root) {
  const REGRAS_DAS_MEI = [
    {
      vigencia_inicio: '2026-01-01',
      vigencia_fim: '2026-12-31',
      salario_minimo: 1621,
      percentual_inss: 5,
      percentual_inss_caminhoneiro: 12,
      icms: 1,
      iss: 5,
      status: 'validado',
      fonte: 'Receita Federal — Simples Nacional, notícia de 02/01/2026 (PGMEI ajustado para 2026): https://www8.receita.fazenda.gov.br/SIMPLESNACiONAL/Noticias/NoticiaCompleta.aspx?id=c3b2044c-ff97-432a-b33c-ecf2a3df6dc3',
      fonte_secundaria: 'Tabela INSS vigência 01/2026 (Portaria Interministerial MPS/MF nº 13/2026): https://www.gov.br/inss/pt-br/direitos-e-deveres/inscricao-e-contribuicao/tabela-de-contribuicao-mensal · FAQ Portal do Empreendedor: https://www.gov.br/empresas-e-negocios/pt-br/empreendedor/perguntas-frequentes',
      base_legal: 'Decreto nº 12.797, de 23/12/2025 — salário mínimo R$ 1.621,00 a partir de 01/01/2026',
      observacoes: 'Valores oficiais 2026: comércio/indústria R$ 82,05; serviços R$ 86,05; comércio+serviços R$ 87,05; caminhoneiro R$ 195,52 (INSS de 12% + ICMS de R$ 1,00). Caminhoneiro que presta serviço municipal soma ISS (R$ 5,00).',
      revisado_por: 'Ednay França',
      revisado_em: '2026-11-27'
    }
  ];

  root.REGRAS_DAS_MEI = REGRAS_DAS_MEI;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { REGRAS_DAS_MEI };
  }
})(typeof window !== 'undefined' ? window : globalThis);
