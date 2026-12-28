(function (root) {
  const REGRAS_MEI_PARA_ME = [
    {
      vigencia_inicio: '2026-01-01',
      vigencia_fim: '2026-12-31',
      teto_mei: 81000,
      margem_excesso_pct: 20,
      teto_2027: 110000,
      teto_2028: 140000,
      empregados_mei_2027: 2,
      teto_me_simples: 360000,
      limite_simulacao_mensal: 1000000,
      status: 'validado',
      fonte: 'LC 123/2006, art. 18-A, §§ 1º, 7º, 9º e 10 — https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp123.htm · Manual do Desenquadramento do SIMEI (Receita Federal) — https://www8.receita.fazenda.gov.br/SimplesNacional/Arquivos/manual/Manual_Desenquadramento_SIMEI.pdf',
      fonte_secundaria: 'LC 238/2026, arts. 1º, 2º e 10 — https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp238.htm · gov.br: Transição do MEI para Microempresa — https://www.gov.br/empresas-e-negocios/pt-br/empreendedor/servicos-para-mei/quero-crescer-desenquadramento · gov.br/memp: Teto do MEI e notícia de 17/10/2026',
      base_legal: 'Teto 2026: R$ 81.000 (LC 123/2006, art. 18-A, § 1º). Excesso de até 20% (R$ 97.200): desenquadramento em 01/01 do ano seguinte, diferença em parcela única (art. 18-A, §§ 7º, III, a e 10). Acima de 20%: retroativo a 01/01 do ano do excesso (art. 18-A, §§ 7º, III, b e 9º). Comunicação obrigatória até o último dia útil do mês seguinte; multa de R$ 50,00 (art. 36-A). Novos tetos: R$ 110.000 em 2027 (LC 238/2026, art. 2º) e R$ 140.000 a partir de 2028 (art. 1º). ME no Simples: até R$ 360.000/ano (LC 123/2006, art. 3º, I).',
      observacoes: 'Quem faturou até R$ 110 mil em 2026 pode pedir (re)enquadramento como MEI a partir de 01/2027 segundo o gov.br/memp — análise caso a caso pelo escritório. MEI passa a permitir até 2 empregados a partir de 2027 (LC 238/2026). Limite de simulação por campo (parâmetro de interface, não fiscal): R$ 1.000.000/mês — acima disso a ferramenta direciona para análise individual.',
      revisado_por: 'Ednay França',
      revisado_em: '2026-11-27'
    },
    {
      vigencia_inicio: '2027-01-01',
      vigencia_fim: '2027-12-31',
      teto_mei: 110000,
      margem_excesso_pct: 20,
      teto_2027: 110000,
      teto_2028: 140000,
      empregados_mei_2027: 2,
      teto_me_simples: 360000,
      limite_simulacao_mensal: 1000000,
      status: 'pendente_validacao',
      fonte: 'LC 238/2026, arts. 1º, 2º e 10 — https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp238.htm',
      base_legal: 'Teto MEI 2027: R$ 110.000 (LC 238/2026, art. 2º), proporcional de R$ 9.166,67/mês, com tolerância de 20% até R$ 132.000. Teto 2028: R$ 140.000 (art. 1º), sujeito a condição orçamentária a conferir.',
      observacoes: 'Regra de 2027 EM CONFERÊNCIA (só a Ednay muda status para validado). [[PENDENTE: conferir no texto da lei se os 2 empregados valem para todo MEI ou apenas MEI rural]] · [[PENDENTE: condição orçamentária do teto de R$ 140.000 para 2028]] · Perdão de dívidas de INSS do MEI (LC 238/2026): conferir condições, requerimento e pagamentos em dia exigidos.',
      revisado_por: null,
      revisado_em: null
    }
  ];

  root.REGRAS_MEI_PARA_ME = REGRAS_MEI_PARA_ME;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { REGRAS_MEI_PARA_ME };
  }
})(typeof window !== 'undefined' ? window : globalThis);
