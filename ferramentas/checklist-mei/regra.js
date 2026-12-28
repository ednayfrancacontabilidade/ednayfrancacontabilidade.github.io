(function (root) {
  const REGRAS_CHECKLIST_MEI = [
    {
      vigencia_inicio: '2026-01-01',
      vigencia_fim: '2026-12-31',
      teto_faturamento: 81000,
      status: 'pendente_validacao',
      fonte: 'Portal do Empreendedor — requisitos, formalização e emissão do CCMEI: https://www.gov.br/empreendedor · PGMEI — emissão do DAS: https://www8.receita.fazenda.gov.br/SimplesNacional/PGMEI · DASN-SIMEI — declaração anual: https://www8.receita.fazenda.gov.br/SimplesNacional/aplicacoes.aspx?id=21',
      base_legal: 'Teto de 2026: R$ 81.000 (LC 123/2006, art. 18-A, § 1º). Vencimento mensal do DAS: dia 20. Declaração anual DASN-SIMEI: janeiro do ano seguinte.',
      observacoes: 'Conteúdo procedimental da abertura de MEI conforme o Portal do Empreendedor. Requisitos: 18 anos ou mais, não ser servidor público (com exceções), não ter participação em outra empresa, ocupação permitida e faturamento dentro do teto.',
      fases: [
        {
          titulo: 'Antes de abrir — você se qualifica?',
          itens: [
            { id: 'idade', texto: 'Tenho 18 anos ou mais' },
            { id: 'servidor', texto: 'Não sou servidor público (há exceções — na dúvida, pergunte à Ednay)' },
            { id: 'outra-empresa', texto: 'Não tenho sociedade nem participação em outra empresa' },
            { id: 'ocupacao', texto: 'Minha ocupação está na lista de atividades permitidas ao MEI' },
            { id: 'teto', texto: 'Pretendo faturar até R$ 81 mil neste ano (teto de 2026)' }
          ]
        },
        {
          titulo: 'Separe antes de começar',
          itens: [
            { id: 'cpf', texto: 'CPF em mãos' },
            { id: 'titulo-eleitor', texto: 'Título de eleitor em mãos (ou declaração de quem não o possui)' },
            { id: 'endereco', texto: 'Comprovante de endereço (da empresa ou da sua residência, se trabalhar de casa)' },
            { id: 'contato', texto: 'Celular e e-mail ativos para receber os dados do CNPJ' }
          ]
        },
        {
          titulo: 'No Portal do Empreendedor',
          itens: [
            { id: 'govbr', texto: 'Conta gov.br com senha (crie a sua se ainda não tiver)' },
            { id: 'ocupacao-certa', texto: 'Escolhi a ocupação certa — ela define seu CNAE e quais impostos você paga' },
            { id: 'formalizacao', texto: 'Preenchi os dados e concluí a formalização' },
            { id: 'ccmei', texto: 'Baixei o CCMEI — o certificado que comprova o CNPJ' }
          ]
        },
        {
          titulo: 'Depois de abrir',
          itens: [
            { id: 'das-1', texto: 'Emiti o DAS do primeiro mês no PGMEI' },
            { id: 'dia-20', texto: 'Anotado: o DAS vence todo dia 20' },
            { id: 'dasn', texto: 'Lembrete guardado: a declaração anual (DASN-SIMEI) sai em janeiro' },
            { id: 'conta-separada', texto: 'Boa prática: um meio de pagamento só da empresa' }
          ]
        }
      ],
      revisado_por: null,
      revisado_em: null
    },
    {
      vigencia_inicio: '2027-01-01',
      vigencia_fim: '2027-12-31',
      teto_faturamento: 110000,
      status: 'pendente_validacao',
      fonte: 'Portal do Empreendedor — https://www.gov.br/empreendedor · LC 238/2026, art. 2º — https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp238.htm',
      base_legal: 'Teto do MEI em 2027: R$ 110.000 (LC 238/2026, art. 2º). Vencimento mensal do DAS: dia 20. Declaração anual DASN-SIMEI: janeiro do ano seguinte.',
      observacoes: 'Regra de 2027 EM CONFERÊNCIA (só a Ednay muda status para validado). [[PENDENTE: validar a aplicação do novo teto no checklist e se os 2 empregados valem para todo MEI]]',
      fases: [
        {
          titulo: 'Antes de abrir — você se qualifica?',
          itens: [
            { id: 'idade', texto: 'Tenho 18 anos ou mais' },
            { id: 'servidor', texto: 'Não sou servidor público (há exceções — na dúvida, pergunte à Ednay)' },
            { id: 'outra-empresa', texto: 'Não tenho sociedade nem participação em outra empresa' },
            { id: 'ocupacao', texto: 'Minha ocupação está na lista de atividades permitidas ao MEI' },
            { id: 'teto', texto: 'Pretendo faturar até R$ 110 mil em 2027 (teto de 2027, LC 238/2026)' }
          ]
        },
        {
          titulo: 'Separe antes de começar',
          itens: [
            { id: 'cpf', texto: 'CPF em mãos' },
            { id: 'titulo-eleitor', texto: 'Título de eleitor em mãos (ou declaração de quem não o possui)' },
            { id: 'endereco', texto: 'Comprovante de endereço (da empresa ou da sua residência, se trabalhar de casa)' },
            { id: 'contato', texto: 'Celular e e-mail ativos para receber os dados do CNPJ' }
          ]
        },
        {
          titulo: 'No Portal do Empreendedor',
          itens: [
            { id: 'govbr', texto: 'Conta gov.br com senha (crie a sua se ainda não tiver)' },
            { id: 'ocupacao-certa', texto: 'Escolhi a ocupação certa — ela define seu CNAE e quais impostos você paga' },
            { id: 'formalizacao', texto: 'Preenchi os dados e concluí a formalização' },
            { id: 'ccmei', texto: 'Baixei o CCMEI — o certificado que comprova o CNPJ' }
          ]
        },
        {
          titulo: 'Depois de abrir',
          itens: [
            { id: 'das-1', texto: 'Emiti o DAS do primeiro mês no PGMEI' },
            { id: 'dia-20', texto: 'Anotado: o DAS vence todo dia 20' },
            { id: 'dasn', texto: 'Lembrete guardado: a declaração anual (DASN-SIMEI) sai em janeiro' },
            { id: 'conta-separada', texto: 'Boa prática: um meio de pagamento só da empresa' }
          ]
        }
      ],
      revisado_por: null,
      revisado_em: null
    }
  ];

  root.REGRAS_CHECKLIST_MEI = REGRAS_CHECKLIST_MEI;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { REGRAS_CHECKLIST_MEI };
  }
})(typeof window !== 'undefined' ? window : globalThis);
