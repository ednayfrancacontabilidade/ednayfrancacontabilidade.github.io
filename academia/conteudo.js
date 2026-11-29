(function (root) {
const CONTEUDO_ACADEMIA = {
 "geradoEm": "2026-11-29",
 "fonte": "hubstrom.md",
 "modulos": [
  {
   "id": "P1",
   "nome": "Primeiros passos",
   "total": 7
  },
  {
   "id": "P2",
   "nome": "Monitor Hub",
   "total": 8
  },
  {
   "id": "P3",
   "nome": "Connect Hub",
   "total": 4
  },
  {
   "id": "P4",
   "nome": "XML Hub",
   "total": 11
  },
  {
   "id": "P5",
   "nome": "Task Hub",
   "total": 4
  },
  {
   "id": "P6",
   "nome": "Drive Hub",
   "total": 1
  },
  {
   "id": "P7",
   "nome": "App Hub",
   "total": 1
  }
 ],
 "licoes": {
  "P1-L1": {
   "id": "P1-L1",
   "titulo": "Equipe",
   "modulo": "P1",
   "secoes": [
    {
     "blocos": [
      {
       "tipo": "caminho",
       "chips": [
        "Equipe"
       ],
       "nota": null
      },
      {
       "tipo": "passos",
       "rotulo": "Passo a passo:",
       "texto": null,
       "itens": [
        "Abra a aba **Equipe**.",
        "Clique em **Adicionar colaborador**.",
        "Preencha **nome, telefone, e-mail e departamento**.",
        "Em **informações de acesso**, escolha o perfil: **administrador, gestor ou colaborador**.",
        "Adicione ou remova a **foto** e defina a **senha** de acesso.",
        "Clique em **Salvar** e repita para toda a equipe."
       ]
      }
     ],
     "id": "P1-L1-S1"
    },
    {
     "blocos": [
      {
       "tipo": "regras",
       "itens": [
        "os três perfis são administrador, gestor e colaborador."
       ]
      },
      {
       "tipo": "confirmar",
       "itens": [
        "o que cada perfil pode ou não fazer (o vídeo não explica)."
       ]
      }
     ],
     "id": "P1-L1-S2"
    }
   ],
   "tempo": 2
  },
  "P1-L2": {
   "id": "P1-L2",
   "titulo": "Departamentos",
   "modulo": "P1",
   "secoes": [
    {
     "blocos": [
      {
       "tipo": "caminho",
       "chips": [
        "Departamento"
       ],
       "nota": null
      },
      {
       "tipo": "passos",
       "rotulo": "Passo a passo:",
       "texto": null,
       "itens": [
        "Abra a aba **Departamento**: já existem alguns **departamentos pré-definidos**.",
        "Clique em um departamento para editar **nome, cor, gestor** e **colaboradores** (adicionar ou remover).",
        "**Salve as alterações**. Vale para todos os departamentos.",
        "Se faltar o departamento que você precisa, **crie um novo**."
       ]
      }
     ],
     "id": "P1-L2-S1"
    },
    {
     "blocos": [
      {
       "tipo": "regras",
       "itens": [
        "equipe e departamentos prontos → próximo passo são as **configurações gerais**."
       ]
      },
      {
       "tipo": "ligacao",
       "texto": "O **gestor** de departamento reaparece no Task Hub (P5-L1)."
      },
      {
       "tipo": "confirmar",
       "itens": [
        "a ordem ideal entre cadastrar equipe e departamentos (como os departamentos já vêm pré-definidos, dá para cadastrar a equipe antes)."
       ]
      }
     ],
     "id": "P1-L2-S2"
    }
   ],
   "tempo": 2
  },
  "P1-L3": {
   "id": "P1-L3",
   "titulo": "Configurações gerais (certificado digital do escritório)",
   "modulo": "P1",
   "secoes": [
    {
     "blocos": [
      {
       "tipo": "caminho",
       "chips": [
        "Ícone de engrenagem (topo)",
        "Configurações"
       ],
       "nota": null
      },
      {
       "tipo": "passos",
       "rotulo": "Passo a passo:",
       "texto": null,
       "itens": [
        "Clique na **engrenagem** do topo e em **Configurações**.",
        "Clique em **Adicionar certificado digital** (da contabilidade).",
        "**Arraste ou solte** o arquivo, informe a **senha do certificado** e **salve**.",
        "O sistema sobe o certificado e as **procurações**."
       ]
      }
     ],
     "id": "P1-L3-S1"
    },
    {
     "blocos": [
      {
       "tipo": "regras",
       "itens": [
        "O certificado do escritório contém as **procurações e-CAC** dos clientes; é com ele que o sistema **traz as guias de impostos**.",
        "Na mesma tela: **Meus dados** (seus dados e os da contabilidade), **Senha** e **Aparência** (modo **escuro, claro ou padrão do sistema**)."
       ]
      },
      {
       "tipo": "confirmar",
       "itens": [
        "tipo de certificado aceito (A1/A3), validade/renovação, o que acontece quando o certificado expira. A legenda escreveu \"CAC\"; é e-CAC."
       ]
      }
     ],
     "id": "P1-L3-S2"
    }
   ],
   "tempo": 2
  },
  "P1-L4": {
   "id": "P1-L4",
   "titulo": "Envios",
   "modulo": "P1",
   "secoes": [
    {
     "blocos": [
      {
       "tipo": "caminho",
       "chips": [
        "Configurações gerais",
        "Envios"
       ],
       "nota": null
      },
      {
       "tipo": "passos",
       "rotulo": "Passo a passo:",
       "texto": null,
       "itens": [
        "**WhatsApp:** `Conectar meio de disparo` → leia o **QR code** com o WhatsApp.",
        "**E-mail de disparo:** `Configurar e-mail` → escolha **domínio próprio do Hubstrom** (sai por um e-mail deles) **ou domínio personalizado** (sai do e-mail do escritório; informe e-mail, senha, **servidor** e **porta**).",
        "Escolha o **formato do envio**: **link** ou **anexo**.",
        "Ajuste **horários de envio**.",
        "Ative, se quiser, o **lembrete de leitura da guia** e defina o **intervalo**.",
        "Edite o **corpo do e-mail por imposto** e a **aparência** (logo e cores)."
       ]
      }
     ],
     "id": "P1-L4-S1"
    },
    {
     "blocos": [
      {
       "tipo": "regras",
       "itens": [
        "Por **link**, dá para **rastrear a visualização**; por **anexo**, não.",
        "Horário padrão: **7h às 19h, de segunda a sábado** (dá para configurar fora desse horário).",
        "O **lembrete de leitura** envia um **e-mail** ao cliente que ainda não visualizou a guia.",
        "O corpo do e-mail pode ser **diferente para cada imposto**."
       ]
      },
      {
       "tipo": "confirmar",
       "itens": [
        "se o lembrete funciona no WhatsApp (parece só e-mail); o que acontece se o WhatsApp desconectar; \"domínio próprio\" = e-mail compartilhado do sistema (dedução)."
       ]
      },
      {
       "tipo": "ligacao",
       "texto": "O WhatsApp de **disparo de guias** (aqui) é **diferente** do WhatsApp do **Connect Hub** (P3-L4)."
      }
     ],
     "id": "P1-L4-S2"
    }
   ],
   "tempo": 2
  },
  "P1-L5": {
   "id": "P1-L5",
   "titulo": "Agendamentos",
   "modulo": "P1",
   "secoes": [
    {
     "blocos": [
      {
       "tipo": "caminho",
       "chips": [
        "Agendamentos"
       ],
       "nota": "(provável: dentro de Configurações gerais)"
      },
      {
       "tipo": "passos",
       "rotulo": "Passo a passo:",
       "texto": null,
       "itens": [
        "Abra **Agendamentos** (ligado ao **Monitor Hub**, que envia impostos aos clientes).",
        "Defina a **data de envio de cada imposto** (cada imposto pode ter uma data diferente).",
        "Defina a **categoria de contato** que recebe cada imposto (setor dentro da empresa do cliente)."
       ]
      }
     ],
     "id": "P1-L5-S1"
    },
    {
     "blocos": [
      {
       "tipo": "regras",
       "itens": [
        "exemplo do vídeo: se a equipe entrega todo o **DAS até o dia 14**, agende o envio para o **dia 15**."
       ]
      },
      {
       "tipo": "confirmar",
       "itens": [
        "onde fica exatamente a aba; como criar categorias de contato."
       ]
      },
      {
       "tipo": "ligacao",
       "texto": "A data de agendamento controla a geração das guias (P2-L1), a transmissão da DCTF Web (P2-L3) e as caixas FGTS/DET (P2-L7)."
      }
     ],
     "id": "P1-L5-S2"
    }
   ],
   "tempo": 2
  },
  "P1-L6": {
   "id": "P1-L6",
   "titulo": "Clientes",
   "modulo": "P1",
   "secoes": [
    {
     "blocos": [
      {
       "tipo": "caminho",
       "chips": [
        "Clientes (menu esquerdo)",
        "Meus clientes"
       ],
       "nota": null
      },
      {
       "tipo": "passos",
       "rotulo": "Passo a passo (cadastro em lote):",
       "texto": "`Ações > Adicionar clientes em lote` → baixe o **modelo de planilha** → preencha → suba o arquivo.",
       "itens": []
      }
     ],
     "id": "P1-L6-S1"
    },
    {
     "blocos": [
      {
       "tipo": "passos",
       "rotulo": "Passo a passo (individual):",
       "texto": "`Ações > Adicionar cliente` → preencha → salvar.",
       "itens": []
      },
      {
       "tipo": "subtitulo",
       "texto": "**Certificados dos clientes:**"
      },
      {
       "tipo": "lista",
       "itens": [
        "Em lote: `Ações > Adicionar certificados em lote` (selecione ou arraste vários arquivos).",
        "Individual: botão **+** → **Adicionar certificado** (arrastar ou soltar)."
       ]
      }
     ],
     "id": "P1-L6-S2"
    },
    {
     "blocos": [
      {
       "tipo": "regras",
       "itens": [
        "com os certificados no sistema, o Hubstrom **monitora o vencimento** dos certificados e das **procurações e-CAC**."
       ]
      },
      {
       "tipo": "confirmar",
       "itens": [
        "colunas da planilha; como o sistema liga cada certificado ao cliente no lote (provavelmente CNPJ); onde cadastrar categorias de contato e contatos do cliente."
       ]
      }
     ],
     "id": "P1-L6-S3"
    }
   ],
   "tempo": 2
  },
  "P1-L7": {
   "id": "P1-L7",
   "titulo": "Dashboard de clientes e suporte",
   "modulo": "P1",
   "secoes": [
    {
     "blocos": [
      {
       "tipo": "caminho",
       "chips": [
        "Clientes (dashboard)"
       ],
       "nota": null
      },
      {
       "tipo": "subtitulo",
       "texto": "**Mostra:**"
      },
      {
       "tipo": "lista",
       "itens": [
        "Total de **clientes**, **certificados ativos**, **procurações e-CAC ativas**, certificados e procurações **vencendo**.",
        "Distribuição por **estado, região, regime tributário** e **natureza jurídica**; **crescimento** da base; **últimos clientes cadastrados**."
       ]
      },
      {
       "tipo": "subtitulo",
       "texto": "**Suporte:** ícone de **ajuda** (canto superior) → abre **chat direto** com a equipe de suporte."
      },
      {
       "tipo": "confirmar",
       "itens": [
        "se os alertas de vencimento geram notificação ou só números; se a distribuição é mapa ou gráfico."
       ]
      },
      {
       "tipo": "texto",
       "texto": "## P2 — MONITOR HUB"
      }
     ],
     "id": "P1-L7-S1"
    }
   ],
   "tempo": 2
  },
  "P2-L1": {
   "id": "P2-L1",
   "titulo": "Monitor Hub: visão geral e regras comuns",
   "modulo": "P2",
   "secoes": [
    {
     "blocos": [
      {
       "tipo": "caminho",
       "chips": [
        "Monitor Hub",
        "Simples Nacional"
       ],
       "nota": "(exemplo; vale para as outras abas)"
      },
      {
       "tipo": "subtitulo",
       "texto": "**Estrutura:** a primeira aba é o **dashboard**; a aba **Simples Nacional** envia **PGDAS-D e PGMEI** automaticamente."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Associar clientes:** `Associar clientes` → selecione → **Adicionar selecionados**."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Frequência:**"
      },
      {
       "tipo": "lista",
       "itens": [
        "**Situação de pagamento** (a vencer, em dia, pendente): atualizada **diariamente**.",
        "**Geração e envio das guias:** **1 vez por mês**, na data de `Configurações gerais > Agendamentos`."
       ]
      },
      {
       "tipo": "regras",
       "itens": [
        "A ferramenta **só emite a guia**: **não faz nem entrega a declaração**. A declaração precisa já estar entregue.",
        "Se a declaração for entregue **depois da data de agendamento**, a guia **não** é emitida sozinha: faça **atualização manual**."
       ]
      },
      {
       "tipo": "subtitulo",
       "texto": "**Atualização manual (`Gerar ou verificar em lote`):**"
      },
      {
       "tipo": "lista",
       "itens": [
        "**Gerar e enviar novas guias:** refaz a rotina; guias já emitidas e **não pagas** são **recalculadas** e reenviadas.",
        "**Apenas verificar pagamentos:** só atualiza e mostra o que não foi pago.",
        "Coluna **Atualizações:** quantos recálculos já foram feitos. Limite: **10/mês no Enterprise** e **4/mês no Professional**."
       ],
       "seloPreco": true
      },
      {
       "tipo": "subtitulo",
       "texto": "**Envios:** automáticos ou manuais, por **WhatsApp e e-mail**."
      },
      {
       "tipo": "lista",
       "itens": [
        "Coluna **Enviar:** habilita/desabilita o envio automático por cliente (ou todos).",
        "Envio manual: **ícone de envio** (coluna Ações) → escolha contatos → **Enviar últimas guias**."
       ]
      },
      {
       "tipo": "subtitulo",
       "texto": "**Rastreabilidade:**"
      },
      {
       "tipo": "lista",
       "itens": [
        "Ícone **enviado** verde = última guia enviada; ícone **download** verde = guia baixada.",
        "**Lupa (histórico de envio):** destino (número/e-mail), data e hora.",
        "**Visualização:** se o cliente abriu a guia (**só em envio por link**).",
        "**Não enviados:** erros (ex.: e-mail ou WhatsApp com problema)."
       ]
      },
      {
       "tipo": "subtitulo",
       "texto": "**Parâmetros do cliente (`Ações > editar parâmetros`):**"
      },
      {
       "tipo": "lista",
       "itens": [
        "Buscar só o **último período** ou, por padrão, as **últimas três guias** (para buscar três, **desabilite** a opção de último período).",
        "A tela mostra situação do período atual, última declaração entregue, **sublimite**, envio automático, rastreio e data da última busca.",
        "Para **parar de enviar** a um cliente: selecione-o e use a opção \"Limpar usar agendamento\" (nome a confirmar).",
        "**Ações em lote:** remover clientes, editar parâmetros, baixar guias (todos ou selecionados)."
       ]
      },
      {
       "tipo": "confirmar",
       "itens": [
        "nome exato do botão \"Limpar usar agendamento\" e o que ele faz além de parar o envio."
       ]
      }
     ],
     "id": "P2-L1-S1"
    }
   ],
   "tempo": 3
  },
  "P2-L2": {
   "id": "P2-L2",
   "titulo": "Simples Nacional (recursos da aba)",
   "modulo": "P2",
   "secoes": [
    {
     "blocos": [
      {
       "tipo": "subtitulo",
       "texto": "**Relatório de faturamento** (`Ações (três pontos)`): últimos **12 meses**; escolha o **período**; **Baixar PDF**; selecione o **contador e o CRC** que assinam; o arquivo vem **já assinado**."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Filtro:** por **tipo de sublimite**."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Histórico de busca (`Ações > histórico de busca`)** abre o **dashboard do cliente** com: total de PGDAS **pago e pendente**, **próximo vencimento**, **receita do ano atual** (período alterável), **faturamento dos últimos 12 meses**, **situação de pagamentos** (pagas, pendentes, em atraso), **sublimite** (quanto falta para ultrapassar) e **recolhimentos mensais**."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Aba Guias:** baixe o **recibo** e a **declaração** do e-CAC, a **ciência da MAED** (quando existir) e a **DAS**."
      },
      {
       "tipo": "regras",
       "itens": [
        "o sistema **não envia a MAED ao cliente**."
       ]
      },
      {
       "tipo": "confirmar",
       "itens": [
        "nome correto de \"MAED\" (legenda automática); de onde vem o CRC; tipos de receita do filtro de sublimite."
       ]
      }
     ],
     "id": "P2-L2-S1"
    }
   ],
   "tempo": 2
  },
  "P2-L3": {
   "id": "P2-L3",
   "titulo": "DCTF Web",
   "modulo": "P2",
   "secoes": [
    {
     "blocos": [
      {
       "tipo": "caminho",
       "chips": [
        "Monitor Hub",
        "DCTF Web"
       ],
       "nota": null
      },
      {
       "tipo": "regras",
       "itens": [
        "Com a **transmissão automática** habilitada (em **configuração de transmissão**), o sistema **transmite à Receita Federal**, **emite a guia** e **envia**.",
        "Isso ocorre na **data de agendamento** (`Configurações gerais > Agendamentos`).",
        "**Atualização manual** = a transmissão é feita **de novo**.",
        "A guia é **unificada**: reúne **EFD-Reinf, eSocial e MIT**, com **vencimento no dia 20**. 💲 *Conferir prazo.*",
        "Busca a guia do **último período** e a do **13º**."
       ],
       "seloPreco": true
      },
      {
       "tipo": "subtitulo",
       "texto": "**Histórico de busca (lupa):** comprovante de pagamento, categoria, origem, tipo, busca e valor. **Ver débitos** mostra os impostos que compõem a guia. Baixe a **guia do período**, a **declaração** ou o **extrato**."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Diferença importante:** no **Simples Nacional** o sistema **só emite a guia**; na **DCTF Web** ele também **transmite**."
      },
      {
       "tipo": "confirmar",
       "itens": [
        "o que acontece se faltar informação para transmitir; como funciona a guia do 13º; se \"EFD\" é EFD-Reinf."
       ]
      }
     ],
     "id": "P2-L3-S1"
    }
   ],
   "tempo": 2
  },
  "P2-L4": {
   "id": "P2-L4",
   "titulo": "FGTS Digital",
   "modulo": "P2",
   "secoes": [
    {
     "blocos": [
      {
       "tipo": "caminho",
       "chips": [
        "Monitor Hub",
        "FGTS Digital"
       ],
       "nota": null
      },
      {
       "tipo": "subtitulo",
       "texto": "**Requisito:** **procuração do cliente** para consultar o FGTS Digital."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Histórico de busca (lupa):** colaboradores **ativos**, **folha de pagamento**, **média salarial**, **total de FGTS recolhido no mês**, **remuneração total dos últimos 6 meses**, situação (**ativos, afastados, desligados**), **rescisões e motivos**, **recolhimentos mensais**."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Guias:**"
      },
      {
       "tipo": "lista",
       "itens": [
        "O sistema busca as **guias pendentes dos últimos 12 meses**.",
        "**Pagas:** as já pagas. **Débitos:** colaboradores que compõem a guia e valores. **Consignado:** se houve consignado.",
        "Cada guia mostra **período, situação, tipo, vencimento, encargos, juros, multas e valor total**.",
        "Tipos enviados: **guia mensal, guia rescisória e guia individualizada**."
       ]
      },
      {
       "tipo": "subtitulo",
       "texto": "**Empregados:** lista de quem passou ou está na empresa; **Detalhes** (admissão) e **Competências** (guias pagas do colaborador)."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Mensagens:** caixas postais do **FGTS** e do **DET**."
      },
      {
       "tipo": "confirmar",
       "itens": [
        "nome correto da procuração (legenda: \"da SP\"); se o envio é automático como nas outras abas."
       ]
      }
     ],
     "id": "P2-L4-S1"
    }
   ],
   "tempo": 2
  },
  "P2-L5": {
   "id": "P2-L5",
   "titulo": "Parcelamentos",
   "modulo": "P2",
   "secoes": [
    {
     "blocos": [
      {
       "tipo": "caminho",
       "chips": [
        "Monitor Hub",
        "Parcelamentos"
       ],
       "nota": null
      },
      {
       "tipo": "subtitulo",
       "texto": "**Preparação:** `Associar clientes` (vale para **todos** os parcelamentos). Só depois o sistema começa a enviar as guias."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Sub-abas:** **Simples Nacional** (inclui MEI), **PGFN** (busca pelo **código de referência**), **Receita Federal** (**Simples Previdenciário** e **Não Previdenciário**) e **Especiais**."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Histórico de busca (`Ações`):** parcelas **pagas e restantes**, **próximo vencimento**, **valor consolidado**, **progresso** e o que consta na **guia atual**. Aba **Guias**: pendentes e pagas; baixar arquivo."
      },
      {
       "tipo": "regras",
       "itens": [
        "O sistema traz as **últimas 6 guias pendentes** (não dá para trazer mais).",
        "**Não emite guias** se houver **mais de 6 pendências** no parcelamento.",
        "No **PSN**: **guia atual e a do mês anterior**. Nos demais: **todas as guias**."
       ]
      },
      {
       "tipo": "confirmar",
       "itens": [
        "nomes exatos dos parcelamentos (legenda: \"PSN Help e Pert\", \"Lei 11.000/12.000\", \"Solicitar e Acompanhar\"); o que fazer quando passa de 6 pendências."
       ]
      }
     ],
     "id": "P2-L5-S1"
    }
   ],
   "tempo": 2
  },
  "P2-L6": {
   "id": "P2-L6",
   "titulo": "Situação fiscal",
   "modulo": "P2",
   "secoes": [
    {
     "blocos": [
      {
       "tipo": "caminho",
       "chips": [
        "Monitor Hub",
        "Situação Fiscal"
       ],
       "nota": null
      },
      {
       "tipo": "subtitulo",
       "texto": "**Três áreas:** **Relatório fiscal**, **Certidões**, **Comprovantes**."
      },
      {
       "tipo": "lista",
       "itens": [
        "**Relatório fiscal:** o mesmo do **e-CAC**; `Ações > histórico de busca` lista os emitidos; **Arquivo** baixa para enviar ao cliente.",
        "**Certidões:** o sistema emite e envia **CND federal** e **CND estadual**. `Certidões > Todos` mostra **quais estados** são atendidos. Para escolher quais CNDs de cada cliente: `Ações (três pontinhos) > editar parâmetros` → marque **federais e estaduais** → **salvar**.",
        "**Comprovantes:** comprovantes de tudo que o cliente **pagou** gerado no e-CAC. **Detalhes**: período, data, **data de arrecadação**, **código da receita principal**, **valor original** e valor com multa/juros/encargos."
       ]
      },
      {
       "tipo": "confirmar",
       "itens": [
        "periodicidade da emissão de certidões; diferença entre a lupa de busca e a de histórico em Certidões."
       ]
      }
     ],
     "id": "P2-L6-S1"
    }
   ],
   "tempo": 2
  },
  "P2-L7": {
   "id": "P2-L7",
   "titulo": "Caixas postais",
   "modulo": "P2",
   "secoes": [
    {
     "blocos": [
      {
       "tipo": "caminho",
       "chips": [
        "Monitor Hub",
        "Caixas Postais"
       ],
       "nota": null
      },
      {
       "tipo": "subtitulo",
       "texto": "**Caixas monitoradas:** **e-CAC**, **FGTS** e **DET** (Domicílio Eletrônico Trabalhista). Dá para **abrir e ler** a mensagem no sistema."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Atualização:**"
      },
      {
       "tipo": "lista",
       "itens": [
        "**e-CAC:** **diária**.",
        "**FGTS e DET:** na **data de agendamento**."
       ]
      },
      {
       "tipo": "subtitulo",
       "texto": "**Controle:** dá para **pausar o agendamento** das caixas. Em **editar parâmetros**, ative **somente mensagens importantes** (funciona igual nas três caixas)."
      },
      {
       "tipo": "confirmar",
       "itens": [
        "critério do que é \"importante\"; se o escritório é avisado de mensagem nova; se a pausa é individual ou em lote."
       ]
      }
     ],
     "id": "P2-L7-S1"
    }
   ],
   "tempo": 2
  },
  "P2-L8": {
   "id": "P2-L8",
   "titulo": "Declarações",
   "modulo": "P2",
   "secoes": [
    {
     "blocos": [
      {
       "tipo": "caminho",
       "chips": [
        "Monitor Hub",
        "Declarações"
       ],
       "nota": null
      },
      {
       "tipo": "regras",
       "itens": [
        "**sem configuração**; é uma aba de **monitoramento**."
       ]
      },
      {
       "tipo": "subtitulo",
       "texto": "**Mostra:** **situação da declaração**, **última declaração**, **cliente**, **última busca**. Declarações acompanhadas: **PGDAS-D, DCTF Web, FGTS, DEFIS e DIRF**."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Lupa (histórico de busca):** mostra as **guias** referentes a essas declarações (as mesmas das abas **Simples Nacional**, **FGTS Digital** e **DCTF Web**)."
      },
      {
       "tipo": "dica",
       "texto": "*Dica da equipe:* se uma guia do Simples não saiu, confira aqui se a declaração foi entregue."
      },
      {
       "tipo": "confirmar",
       "itens": [
        "se há alerta de atraso; como DEFIS e DIRF são verificadas."
       ]
      },
      {
       "tipo": "texto",
       "texto": "## P3 — CONNECT HUB"
      }
     ],
     "id": "P2-L8-S1"
    }
   ],
   "tempo": 2
  },
  "P3-L1": {
   "id": "P3-L1",
   "titulo": "Configurações do chat do aplicativo",
   "modulo": "P3",
   "secoes": [
    {
     "blocos": [
      {
       "tipo": "caminho",
       "chips": [
        "Connect Hub (chat do aplicativo)",
        "três pontinhos ao lado do envio em lote",
        "Configurações"
       ],
       "nota": null
      },
      {
       "tipo": "subtitulo",
       "texto": "**Notificações:** **sonora** (escolha o som), **visual** (permita as notificações no **navegador**) e **avançadas** (**intervalo** entre notificações)."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Permissões de acesso (por colaborador):** **acesso completo** (todas as conversas), **somente URA** (só o que foi designado ao seu setor), **não ver**."
      },
      {
       "tipo": "subtitulo",
       "texto": "**URA** (unidade de resposta automática): ative primeiro. Depois:"
      },
      {
       "tipo": "lista",
       "itens": [
        "**Mensagem inicial** + **menu** com os **departamentos** (os de Primeiros Passos).",
        "**Falar com atendente** = **opção zero** (defina texto e departamento).",
        "**Mensagem de encerramento**; **encerramento automático** por inatividade + **mensagem de inatividade**.",
        "**Pesquisa de satisfação** (nota de **1 a 5**), mensagem, **agradecimento**, **tempo** para responder e **mensagem de pesquisa expirada**.",
        "**Horário de funcionamento** + **mensagem de ausência**."
       ]
      },
      {
       "tipo": "subtitulo",
       "texto": "**IAs do chat:** **detecção inteligente de departamento** (cliente digita o que precisa e a IA escolhe o setor) e **análise de IA no encerramento** (nota ao atendimento)."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Permissões gerais:** **assinatura de mensagem** (nome do colaborador) e **mini chat** (botão flutuante em todas as páginas)."
      },
      {
       "tipo": "confirmar",
       "itens": [
        "frase truncada sobre \"usuários da URA iniciarem conversa\"; se a nota da IA substitui a pesquisa; se as IAs dependem de plano."
       ]
      }
     ],
     "id": "P3-L1-S1"
    }
   ],
   "tempo": 2
  },
  "P3-L2": {
   "id": "P3-L2",
   "titulo": "Funcionalidades do chat do aplicativo",
   "modulo": "P3",
   "secoes": [
    {
     "blocos": [
      {
       "tipo": "subtitulo",
       "texto": "**Conversas:** envie **arquivos, áudios, fotos**; gere **sugestão de resposta com IA**."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Ações com IA (canto superior direito):**"
      },
      {
       "tipo": "lista",
       "itens": [
        "**Resumir conversa** → **Novo resumo** → escolha o **período** → gerar.",
        "**Satisfação de conversa** → **Nova** → **período** → **Analisar satisfação** (para quem **não** deixou a análise automática ligada)."
       ]
      },
      {
       "tipo": "subtitulo",
       "texto": "**Envio de arquivos na conversa:**"
      },
      {
       "tipo": "lista",
       "itens": [
        "A **mensagem acompanhante** vai **só pelo chat do aplicativo**.",
        "Para **reforçar**: o mesmo arquivo também por **WhatsApp e e-mail**, com **categoria de contato** e **repetição diária** por um período."
       ]
      },
      {
       "tipo": "subtitulo",
       "texto": "**Envios em lote:**"
      },
      {
       "tipo": "lista",
       "itens": [
        "**PDFs em lote:** arraste vários PDFs **sem escolher o destino**; o sistema **lê CNPJ, inscrição estadual ou municipal**, acha o cliente e envia. Defina **título**, **categoria do documento** e **mensagem**.",
        "**Pastas em lote:** a pasta precisa ter o **nome = CNPJ do cliente, sem ponto e sem traço**.",
        "**Mensagem em lote no aplicativo:** gera **notificação** no app."
       ]
      },
      {
       "tipo": "confirmar",
       "itens": [
        "o que acontece se não achar o CNPJ no PDF; limite de tamanho/quantidade; diferença entre título, categoria do documento e categoria de contato."
       ]
      }
     ],
     "id": "P3-L2-S1"
    }
   ],
   "tempo": 2
  },
  "P3-L3": {
   "id": "P3-L3",
   "titulo": "Chat interno",
   "modulo": "P3",
   "secoes": [
    {
     "blocos": [
      {
       "tipo": "caminho",
       "chips": [
        "Connect Hub",
        "Chat interno"
       ],
       "nota": null
      },
      {
       "tipo": "subtitulo",
       "texto": "**Configurações:** **notificação sonora** (som e volume), **visual**, **botão de nostalgia** (chamar atenção, como no MSN; chacoalha a tela do colega), **avançadas** (intervalo), **mini chat**."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Funcionalidades:** **canal** (escritório inteiro), **grupos privados** (setores), **conversas individuais**, **ligação**, **chamada de vídeo**, **emojis**, **arquivos**, **áudio**."
      },
      {
       "tipo": "confirmar",
       "itens": [
        "como criar canal/grupo; se ligações valem só entre equipe; se o mini chat é o mesmo botão do chat do aplicativo."
       ]
      }
     ],
     "id": "P3-L3-S1"
    }
   ],
   "tempo": 2
  },
  "P3-L4": {
   "id": "P3-L4",
   "titulo": "Integração com WhatsApp",
   "modulo": "P3",
   "secoes": [
    {
     "blocos": [
      {
       "tipo": "subtitulo",
       "texto": "**Conectar:** `três pontos > Mais opções > Novo telefone` → leia o **QR code** → confirme. O sistema **espelha** suas conversas."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Configurações:**"
      },
      {
       "tipo": "lista",
       "itens": [
        "**Números conectados:** **Professional = 1**, **Enterprise = 3** sem custo adicional. Dá para **desconectar**.",
        "**Permissões de acesso:** **não ver**, **somente URA**, **acesso completo**.",
        "**URA** (mais completa que a do chat do app): mensagem inicial; **departamentos** (entram ou não no menu, com **mensagem por departamento**); **falar com atendente** (sem departamento escolhido → vai ao departamento **ativo**); encerramento e **inatividade**; **desativar a URA após erros repetidos** no menu (você define o **número de erros**); **pesquisa de satisfação** (o sistema **só lê notas de 1 a 5**); **horário de funcionamento** (se **desabilitado**, a URA funciona **24h/7 dias**).",
        "**IA:** detecção de departamento; ao encerrar, **resumo** e **análise de satisfação** automáticos.",
        "**Permissões:** **espelhamento** (guarda as **mídias no Drive Hub**), **assinatura de mensagem**, **integração**, **mini chat**.",
        "**Respostas rápidas:** atalhos com **barra (/)**, limite de **20**."
       ],
       "seloPreco": true
      },
      {
       "tipo": "subtitulo",
       "texto": "**Funcionalidades:** ações de IA (resumir, satisfação, sugestões **profissionais** e **amigáveis**); arquivos/emojis/áudios; **desativar a URA numa conversa** (três pontos); **listas de transmissão** (ver contatos, listas, criar, **agendar transmissão** com data, horário, texto e anexo); **nova conversa** (ícone verde: nome, telefone, mensagem)."
      },
      {
       "tipo": "alerta",
       "texto": "*Privacidade:* o espelhamento traz **todas** as conversas e mídias do número para o sistema e para o Drive Hub (Dica da equipe: avisar a equipe)."
      },
      {
       "tipo": "confirmar",
       "itens": [
        "frase truncada sobre \"usuários da URA iniciarem atendimentos\"; o que é a permissão \"Integração\"; limites de planos para IA e respostas rápidas."
       ]
      },
      {
       "tipo": "texto",
       "texto": "## P4 — XML HUB"
      }
     ],
     "id": "P3-L4-S1"
    }
   ],
   "tempo": 2
  },
  "P4-L1": {
   "id": "P4-L1",
   "titulo": "Configurações do XML Hub",
   "modulo": "P4",
   "secoes": [
    {
     "blocos": [
      {
       "tipo": "caminho",
       "chips": [
        "menu esquerdo → **XML Hub**"
       ],
       "nota": "menu esquerdo → XML Hub"
      },
      {
       "tipo": "subtitulo",
       "texto": "**Adicionar clientes ao monitoramento (Central do XML):** `Ações > Adicionar ao monitoramento` → selecione os clientes."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Certificado:** sem o **certificado digital do cliente**, o sistema **não busca as notas**; aparece um **ícone de atenção** → clique e **arraste ou solte** o certificado."
      },
      {
       "tipo": "subtitulo",
       "texto": "**O que é buscado:** **NF-e (modelo 55)**, **NFC-e (modelo 65)**, **nota fiscal de serviço** e **CT-e**, **até a série 10**."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Série 11 em diante:** é preciso configurar:"
      },
      {
       "tipo": "lista",
       "itens": [
        "**Individual:** `três pontinhos > Configurações de saída` → arraste um **XML de saída** como **referência**.",
        "**Em lote:** `Ações > Configurar saída em lote` → suba os XMLs de saída (a partir da série 11)."
       ]
      },
      {
       "tipo": "subtitulo",
       "texto": "**Horário:** dá para buscar XMLs **só à noite, das 18h às 8h**."
      },
      {
       "tipo": "subtitulo",
       "texto": "**NFS-e sem certificado:** ative a busca de **Nota Fiscal de Serviço** e informe a **senha do cliente no portal nacional**."
      },
      {
       "tipo": "confirmar",
       "itens": [
        "onde se liga o horário noturno; nome exato do portal nacional (provavelmente NFS-e); como o XML de referência é usado."
       ]
      },
      {
       "tipo": "dica",
       "texto": "*Dica da equipe:* guarde com cuidado a senha do portal do cliente."
      }
     ],
     "id": "P4-L1-S1"
    }
   ],
   "tempo": 2
  },
  "P4-L2": {
   "id": "P4-L2",
   "titulo": "Adicionando XMLs antigos",
   "modulo": "P4",
   "secoes": [
    {
     "blocos": [
      {
       "tipo": "subtitulo",
       "texto": "**Duas formas:**"
      },
      {
       "tipo": "lista",
       "itens": [
        "**Upload direto:** clique no ícone de **nuvem** (canto direito) e **arraste ou solte** os XMLs.",
        "**Busca por chave de acesso:** `Buscar NFE por chave` → informe as **chaves de acesso**."
       ]
      },
      {
       "tipo": "confirmar",
       "itens": [
        "se o upload exige indicar o cliente; se a busca por chave serve para NFC-e/NFS-e/CT-e e se exige certificado."
       ]
      }
     ],
     "id": "P4-L2-S1"
    }
   ],
   "tempo": 2
  },
  "P4-L3": {
   "id": "P4-L3",
   "titulo": "Dados de monitoramento",
   "modulo": "P4",
   "secoes": [
    {
     "blocos": [
      {
       "tipo": "subtitulo",
       "texto": "**Painel:** **quantidade de clientes**, **total de XMLs baixados**, **XMLs baixados no mês**, **limite de XMLs** e **quantos estão na fila**."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Remover cliente:** `três pontos (canto direito) > Remover cliente` → o sistema **não captura mais** os XMLs dele."
      },
      {
       "tipo": "confirmar",
       "itens": [
        "valor do limite e se depende do plano; o que acontece ao atingir o limite; se os XMLs já baixados são mantidos ao remover."
       ]
      }
     ],
     "id": "P4-L3-S1"
    }
   ],
   "tempo": 2
  },
  "P4-L4": {
   "id": "P4-L4",
   "titulo": "Notas fiscais",
   "modulo": "P4",
   "secoes": [
    {
     "blocos": [
      {
       "tipo": "caminho",
       "chips": [
        "canto direito",
        "Notas fiscais"
       ],
       "nota": null
      },
      {
       "tipo": "subtitulo",
       "texto": "**Filtros:** **situação, competência, etiqueta, período**."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Ações:** **exportar para planilha** (conferência), **baixar PDF ou XML**, **manifestar** a nota, **adicionar etiquetas**."
      },
      {
       "tipo": "confirmar",
       "itens": [
        "o que são as etiquetas; tipos de manifestação; situações possíveis."
       ]
      }
     ],
     "id": "P4-L4-S1"
    }
   ],
   "tempo": 2
  },
  "P4-L5": {
   "id": "P4-L5",
   "titulo": "XML Integração",
   "modulo": "P4",
   "secoes": [
    {
     "blocos": [
      {
       "tipo": "subtitulo",
       "texto": "**Para Alterdata e Domínio (sistema contábil):** o Hubstrom mantém os XMLs numa **pasta local**."
      },
      {
       "tipo": "lista",
       "itens": [
        "`XML integração` → **baixar a integração** (**executável** com passo a passo).",
        "Configure a **rotina automática** no sistema contábil, que **puxa os XMLs dessa pasta**."
       ]
      },
      {
       "tipo": "subtitulo",
       "texto": "**Outros sistemas:** `Ações > Baixar em lote`: escolha **período, movimento, situação, formato, tipos de documento** e **complementos** (**cartas de correção**, **notas canceladas**)."
      },
      {
       "tipo": "confirmar",
       "itens": [
        "onde a pasta local fica; se o executável precisa continuar rodando."
       ]
      }
     ],
     "id": "P4-L5-S1"
    }
   ],
   "tempo": 2
  },
  "P4-L6": {
   "id": "P4-L6",
   "titulo": "Detalhes do cliente: como abrir + Resumo financeiro",
   "modulo": "P4",
   "secoes": [
    {
     "blocos": [
      {
       "tipo": "subtitulo",
       "texto": "**Como abrir:** **botão verde com cifrão** (canto direito) → **detalhes do cliente** (a \"camada consultiva\")."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Resumo financeiro:** **XMLs baixados**, **receita bruta**, **custos de entrada**, **lucro bruto**; gráfico de receita bruta × custo de entrada; **composição dos custos** (mercadorias, serviços de terceiros e fretes); **top 5 fornecedores de produtos** e **top 5 prestadores**; **mix de receita** (produtos × serviços), **ticket médio geral** e distribuição da receita."
      },
      {
       "tipo": "confirmar",
       "itens": [
        "como lucro bruto e ticket médio são calculados; período e filtros."
       ]
      }
     ],
     "id": "P4-L6-S1"
    }
   ],
   "tempo": 2
  },
  "P4-L7": {
   "id": "P4-L7",
   "titulo": "Detalhes do cliente: Produtos",
   "modulo": "P4",
   "secoes": [
    {
     "blocos": [
      {
       "tipo": "subtitulo",
       "texto": "**Mostra:** notas de **saída e entrada**, **lucro bruto de produto** (e gráfico), **vendas × compras**, **produtos mais vendidos**, **maiores clientes**, **maiores fornecedores**, **itens mais comprados**."
      }
     ],
     "id": "P4-L7-S1"
    }
   ],
   "tempo": 2
  },
  "P4-L8": {
   "id": "P4-L8",
   "titulo": "Detalhes do cliente: Serviços",
   "modulo": "P4",
   "secoes": [
    {
     "blocos": [
      {
       "tipo": "subtitulo",
       "texto": "**Mostra:** notas **prestadas e tomadas**, **retenções sofridas e efetuadas**, **saldo líquido de serviços** (gráfico prestadas × tomadas)."
      },
      {
       "tipo": "lista",
       "itens": [
        "**Tomadores:** receita por tomador, **concentração de receita**, evolução por tomador.",
        "**Serviços contratados:** **maiores prestadores**, **evolução dos custos com terceiros**, lista de serviços contratados.",
        "**Retenções:** por tomador (**INSS** e **ISS** retidos), gráfico de retenções acumuladas (**IR, CSLL, PIS, COFINS, INSS, ISS**), retenção × receita; lista por tomador **exportável para planilha**."
       ]
      }
     ],
     "id": "P4-L8-S1"
    }
   ],
   "tempo": 2
  },
  "P4-L9": {
   "id": "P4-L9",
   "titulo": "Detalhes do cliente: Notas fiscais e Fiscal detalhado",
   "modulo": "P4",
   "secoes": [
    {
     "blocos": [
      {
       "tipo": "subtitulo",
       "texto": "**Notas fiscais (do cliente):** mesmo modelo da tela de Notas Fiscais: **exportar para planilha, baixar o lote, etiquetar, manifestar, baixar PDF/XML**."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Fiscal detalhado:** **apuração completa por tributo**: **ICMS**, **ISS**, **PIS e COFINS** apurados, calculados a partir das notas de **entrada e saída**; **retenções na fonte sofridas pelo emitente**; **evolução da carga tributária total** (gráfico) e **carga por categoria** (produtos × serviços)."
      },
      {
       "tipo": "alerta",
       "texto": "São valores apurados **a partir das notas**; não afirmar equivalência com a apuração oficial."
      }
     ],
     "id": "P4-L9-S1"
    }
   ],
   "tempo": 2
  },
  "P4-L10": {
   "id": "P4-L10",
   "titulo": "Detalhes do cliente: Custos com terceiros",
   "modulo": "P4",
   "secoes": [
    {
     "blocos": [
      {
       "tipo": "subtitulo",
       "texto": "**Usa:** notas de **entrada** e notas de **serviços tomadas**."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Mostra:** **compras** e **ticket médio por nota**; **fornecedores que não geram crédito**; **evolução de compras**; **notas tomadas**; **prestadores sem crédito**; **evolução dos custos com serviços**; **top 10 maiores fornecedores** e **lista completa**."
      },
      {
       "tipo": "confirmar",
       "itens": [
        "definição de \"não gera crédito\"; se a lista é exportável."
       ]
      }
     ],
     "id": "P4-L10-S1"
    }
   ],
   "tempo": 2
  },
  "P4-L11": {
   "id": "P4-L11",
   "titulo": "Detalhes do cliente: Alertas e oportunidades",
   "modulo": "P4",
   "secoes": [
    {
     "blocos": [
      {
       "tipo": "subtitulo",
       "texto": "**Simulador (`gerar nova análise > Simular cenários`):** ajuda a ver **o melhor cenário nos próximos anos** para o **Simples Híbrido**."
      },
      {
       "tipo": "lista",
       "itens": [
        "**Dados:** receita bruta, compras totais, compras com e sem crédito, **vendas B2B**, recomendação do **Insight**.",
        "**Premissas:** receita base, compra base, alíquota definida, crescimento projetado, **alíquotas de CBS e IBS**; as porcentagens de **compras com crédito fiscal** e de **vendas B2B** são **editáveis**.",
        "**Resultado:** **cenário 2027**, **projeção 2030**, **economia estimada por ano**, **o que a simulação não considera**, **sensibilidade** da % de compras com crédito, recomendações e **janela de opção** (Simples **Híbrido** × **Tradicional**).",
        "A simulação **só compara o impacto de CBS e IBS × o do DAS**."
       ]
      },
      {
       "tipo": "subtitulo",
       "texto": "**Oportunidades:** **fornecedores impactados pela reforma** (passam a gerar, deixam de gerar ou geram menos crédito); **crescimento em compras** sem negociação."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Alertas:** **concentração de faturamento**; **fornecedores sem crédito**."
      },
      {
       "tipo": "alerta",
       "texto": "É uma **simulação com premissas editáveis**; não substitui o estudo do escritório."
      },
      {
       "tipo": "confirmar",
       "itens": [
        "como o Insight define a recomendação; prazos da janela; valores de alíquotas."
       ]
      },
      {
       "tipo": "texto",
       "texto": "## P5 — TASK HUB"
      }
     ],
     "id": "P4-L11-S1"
    }
   ],
   "tempo": 2
  },
  "P5-L1": {
   "id": "P5-L1",
   "titulo": "Configurações",
   "modulo": "P5",
   "secoes": [
    {
     "blocos": [
      {
       "tipo": "subtitulo",
       "texto": "**Mostra:** **dashboard** (alimentado com o uso) e configurações de **departamentos, carteira de clientes e histórico de ações**."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Departamentos:** há **padrões** e dá para **criar**; defina **cor, gestor e colaboradores**; **adicionar departamento** → **salvar**."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Carteira de clientes:** dentro do departamento, escolha o **colaborador** e os **clientes** → **Adicionar ao responsável**. A partir daí, **toda tarefa daquele departamento para esses clientes é atribuída automaticamente** a ele."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Histórico de ações:** todas as ações do Task Hub, **em todas as abas**."
      },
      {
       "tipo": "confirmar",
       "itens": [
        "se mudar aqui altera os departamentos de Primeiros Passos; se um cliente pode ter mais de um responsável; efeito sobre tarefas já existentes."
       ]
      }
     ],
     "id": "P5-L1-S1"
    }
   ],
   "tempo": 2
  },
  "P5-L2": {
   "id": "P5-L2",
   "titulo": "Modelos",
   "modulo": "P5",
   "secoes": [
    {
     "blocos": [
      {
       "tipo": "subtitulo",
       "texto": "**O que são:** **processos pré-configurados** (rotinas de obrigações; exemplo: **EFD-Reinf**). Faltou um? **Importar modelo**. Quem usa planilha: **Utilizar planilha** (baixe o modelo, preencha, selecione, **gere os modelos**). Processos **mensais** ou **eventuais**."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Abas de edição do processo:**"
      },
      {
       "tipo": "lista",
       "itens": [
        "**Associação:** quais clientes recebem; por **regime tributário** ou por **categoria**. Categorias (filtros) criadas em `Clientes > Meus clientes > Ações > Gerenciar categorias > Criar categoria`; aplique com `Ações em lote > Aplicar categoria`.",
        "**Clientes e exceções:** remover clientes do processo (e adicionar de volta).",
        "**Prazo:** **data mensal fixa** (mensais) ou **tempo estimado de execução** (eventuais); **competência**, **prazo meta** e se **gera multa**.",
        "**Tarefas:** aparecem no calendário da aba Processos.",
        "**Execução em cascata:** a 2ª tarefa só depois da 1ª, e assim por diante.",
        "Por tarefa: **nome, departamento, responsável** (colaborador específico, **responsável do cliente** ou nenhum), **prazo, prioridade, descrição**.",
        "O prazo da tarefa é **sempre anterior** à data de entrega (ex.: entrega dia 15 → tarefas nos dias 12, 13, 14).",
        "**Anexo:** pode ser **obrigatório** (sem ele a tarefa não conclui) e **enviado ao cliente** quando o processo for concluído.",
        "**Tarefa Monitor Hub** (independentes entre si): **Gerar guias**, **Enviar automaticamente ao cliente**, **Verificação manual do envio**."
       ]
      },
      {
       "tipo": "subtitulo",
       "texto": "**Gerar:** valide e **gere**; ative a **recorrência** para repetir todo mês."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Atenção:** \"categorias\" aqui são **categorias de clientes**, diferentes das **categorias de contato** do Agendamento (P1-L5)."
      },
      {
       "tipo": "confirmar",
       "itens": [
        "nomes exatos das abas; efeito de editar um modelo em processos já gerados; quando os mensais são criados no mês."
       ]
      }
     ],
     "id": "P5-L2-S1"
    }
   ],
   "tempo": 2
  },
  "P5-L3": {
   "id": "P5-L3",
   "titulo": "Processos",
   "modulo": "P5",
   "secoes": [
    {
     "blocos": [
      {
       "tipo": "subtitulo",
       "texto": "**Visões:** **calendário** e **tabela**."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Criar processo individual/eventual:** botão **+** (canto direito): **manualmente**, **usando um modelo** (escolhe cliente + modelo) ou **com inteligência artificial** (descreve; continua editável)."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Tarefas no calendário:** clique no **dia**; mude a situação: **concluir, a fazer, em progresso, dispensar**."
      },
      {
       "tipo": "lista",
       "itens": [
        "**Dispensar** abre campo de **justificativa** (ex.: \"o cliente não teve movimento\"); fica em **Comentários** do processo."
       ]
      },
      {
       "tipo": "subtitulo",
       "texto": "**Anexos e envio:** anexe documentos para o cliente; só são enviados **depois que o processo estiver concluído**; envio **individual** ou **em lote** (símbolo de enviar); por **WhatsApp, e-mail e chat do aplicativo**, conforme os **contatos cadastrados**."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Atribuir documentos com IA** (visão tabela): arraste vários PDFs; a IA **lê, identifica o destinatário do processo e anexa**."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Tabela:** **ações em lote** (excluir/editar), **exportar para Excel**, filtros por **responsável, em multa, a fazer, em progresso, concluídos, dispensados, departamento, prazo**."
      },
      {
       "tipo": "confirmar",
       "itens": [
        "como a IA identifica o destinatário e o que acontece se falhar; se a justificativa é obrigatória; quando o processo conta como concluído."
       ]
      }
     ],
     "id": "P5-L3-S1"
    }
   ],
   "tempo": 2
  },
  "P5-L4": {
   "id": "P5-L4",
   "titulo": "Ordem de serviço",
   "modulo": "P5",
   "secoes": [
    {
     "blocos": [
      {
       "tipo": "subtitulo",
       "texto": "**Formulários de solicitação:** gerencie, edite ou crie; **Criar formulário**: **manualmente** ou **com IA**. Preencha **departamento e responsáveis** (a solicitação chega ao lugar certo e o responsável é **notificado**). **Importar modelo**: formulários prontos para liberar aos clientes."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Copiar link:** o cliente escolhe o **serviço** e preenche **sem entrar no aplicativo**. Para um serviço específico, selecione o formulário e **Copiar link**."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Quando o cliente preenche:** **notificação** (topo, em **Task Hub**); na aba **Ordem de serviço** você vê o pedido e pode **gerar um processo** (prazo e responsáveis). O **cliente acompanha a evolução** no aplicativo."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Exportar:** solicitações em **Excel** ou **TXT**; também dá para trazer os **documentos anexados** das ordens (palavra \"importar\" na legenda; provável \"baixar\")."
      },
      {
       "tipo": "confirmar",
       "itens": [
        "onde fica o botão de gerar processo; segurança do link; se formulários importados ficam visíveis a todos."
       ]
      },
      {
       "tipo": "texto",
       "texto": "## P6 — DRIVE HUB"
      }
     ],
     "id": "P5-L4-S1"
    }
   ],
   "tempo": 2
  },
  "P6-L1": {
   "id": "P6-L1",
   "titulo": "Drive Hub (armazenamento em nuvem)",
   "modulo": "P6",
   "secoes": [
    {
     "blocos": [
      {
       "tipo": "subtitulo",
       "texto": "**Dashboard:** **armazenamento usado**, **total de itens**, **últimos arquivos enviados pelo WhatsApp**, **pastas favoritas**, **últimos arquivos acessados**."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Área de trabalho:** arquivos de acesso rápido. **Novo**: **criar pasta** ou **importar arquivo**."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Clientes:** organizados por **nome e CNPJ**; cada um tem **pastas por módulo** (ex.: **Monitor Hub** → CND, PGDAS, PGMEI, DCTF Web...). Há **busca de documentos**."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Compartilhar pasta com o cliente:** crie a pasta em **Novo** (ou use uma existente) → `Clientes > Ações (três pontos) > Compartilhar com o cliente` → selecione a pasta → **Compartilhar pastas**. O cliente vê no **aplicativo**."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Favoritos:** em **Ações**, favorite o **cliente** ou a **pasta do cliente**; aba **Favoritos**."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Aba WhatsApp:** **backup** de tudo enviado e recebido."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Lixeira:** documentos excluídos ficam **até 20 dias**; depois, **exclusão definitiva automática**."
      },
      {
       "tipo": "confirmar",
       "itens": [
        "limite de armazenamento e plano; se o cliente só visualiza ou também envia; se a lixeira restaura; busca por nome ou conteúdo."
       ]
      },
      {
       "tipo": "texto",
       "texto": "## P7 — APP HUB"
      }
     ],
     "id": "P6-L1-S1"
    }
   ],
   "tempo": 2
  },
  "P7-L1": {
   "id": "P7-L1",
   "titulo": "Aplicativo do cliente",
   "modulo": "P7",
   "secoes": [
    {
     "blocos": [
      {
       "tipo": "subtitulo",
       "texto": "**Personalizar o app:** `Personalizar o app` → informações do escritório (**logo, cores e marca**)."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Meus clientes:** mostra **integrados**, com **App Hub Mais** e **não integrados**. Integrar: `Ações em lote > habilitar o acesso`."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Como o cliente acessa:** app **personalizado** → loja com o **nome da contabilidade**; **não personalizado** → loja com o **nome do sistema**; ou **copiar o link** (topo). Entra com **CNPJ** e a **senha** que a ferramenta disponibiliza."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Enviar acesso em lote:** canto direito → **Enviar acesso em lote** → clientes → meio (**WhatsApp** e/ou **e-mail**) → **Enviar acessos**."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Permissões do cliente no app:** em lote (`Gerenciar permissões`, canto direito: de um lado os clientes, do outro as permissões → **salvar**) ou individual (`três pontos > Permissões`)."
      },
      {
       "tipo": "subtitulo",
       "texto": "**Ações (três pontos do cliente):** **Acessar conta** (ver o que o cliente vê), **Bloquear acesso**, **Habilitar App Hub Mais**."
      },
      {
       "tipo": "subtitulo",
       "texto": "**App Hub Mais:** o cliente pode **emitir nota fiscal de serviço**; 💲 **custo adicional de R$ 9,90 por cliente por mês** (conferir com o Hubstrom). Para clientes com Mais: `Cadastro para emissão de nota fiscal de serviço > Novo serviço` → deixe **serviços** e **tomadores** parametrizados; o cliente só seleciona o serviço e o preenchimento é **automático**.",
       "seloPreco": true
      },
      {
       "tipo": "ligacao",
       "texto": "O app do cliente recebe: pastas compartilhadas do **Drive Hub** (P6), mensagens do **Connect Hub** (P3), andamento de ordens do **Task Hub** (P5)."
      },
      {
       "tipo": "confirmar",
       "itens": [
        "lista de permissões disponíveis e padrão; troca de senha; se o bloqueio é reversível; nome exato do app na loja."
       ]
      }
     ],
     "id": "P7-L1-S1"
    }
   ],
   "tempo": 2
  }
 },
 "glossario": [
  {
   "termo": "e-CAC",
   "definicao": "centro virtual de atendimento da Receita Federal. Nas legendas aparece como \"CAC\", \"CCAF\", \"Cark\"."
  },
  {
   "termo": "Procuração e-CAC",
   "definicao": "autorização do cliente para o escritório acessar dados dele. Vem no certificado do escritório."
  },
  {
   "termo": "Certificado digital",
   "definicao": "arquivo + senha que identifica a empresa; o do escritório traz procurações, o do cliente permite buscar XMLs e dados."
  },
  {
   "termo": "PGDAS-D",
   "definicao": "declaração/guia do Simples Nacional. (A legenda escreve \"PG DAS\", \"PGDA's\".)"
  },
  {
   "termo": "PGMEI",
   "definicao": "guia do MEI."
  },
  {
   "termo": "DAS",
   "definicao": "documento de arrecadação do Simples Nacional."
  },
  {
   "termo": "DEFIS",
   "definicao": "declaração anual do Simples Nacional."
  },
  {
   "termo": "DIRF",
   "definicao": "declaração de imposto de renda retido na fonte."
  },
  {
   "termo": "DCTF Web",
   "definicao": "declaração de débitos e créditos tributários federais; no Hubstrom, a guia unifica EFD-Reinf, eSocial e MIT."
  },
  {
   "termo": "EFD-Reinf / eSocial / MIT",
   "definicao": "obrigações que alimentam a DCTF Web (MIT = Módulo de Inclusão de Tributos)."
  },
  {
   "termo": "FGTS Digital",
   "definicao": "plataforma do FGTS; o Hubstrom busca guias de 12 meses."
  },
  {
   "termo": "DET",
   "definicao": "Domicílio Eletrônico Trabalhista (caixa postal)."
  },
  {
   "termo": "CND",
   "definicao": "certidão negativa de débitos (federal e estadual)."
  },
  {
   "termo": "MAED",
   "definicao": "sigla vinda da legenda; confirmar o nome. Aparece como \"ciência da MAED\"."
  },
  {
   "termo": "Sublimite",
   "definicao": "limite de receita do Simples Nacional acompanhado no Monitor Hub."
  },
  {
   "termo": "Parcelamentos (PGFN/RFB)",
   "definicao": "dívidas parceladas; nomes específicos a confirmar."
  },
  {
   "termo": "XML / NF-e (55) / NFC-e (65) / NFS-e / CT-e",
   "definicao": "documentos fiscais eletrônicos capturados pelo XML Hub."
  },
  {
   "termo": "Série",
   "definicao": "série de numeração da nota de saída; o XML Hub busca até a 10ª sem configuração."
  },
  {
   "termo": "Manifestar nota",
   "definicao": "manifestação do destinatário da NF-e (tipos a confirmar)."
  },
  {
   "termo": "CBS / IBS",
   "definicao": "novos tributos da reforma tributária usados no simulador."
  },
  {
   "termo": "Simples Híbrido × Tradicional",
   "definicao": "regimes comparados no simulador."
  },
  {
   "termo": "B2B",
   "definicao": "vendas entre empresas."
  },
  {
   "termo": "URA",
   "definicao": "unidade de resposta automática do Connect Hub."
  },
  {
   "termo": "Espelhamento",
   "definicao": "copiar conversas do WhatsApp para o sistema."
  },
  {
   "termo": "Mini chat",
   "definicao": "botão flutuante de conversas em qualquer módulo."
  },
  {
   "termo": "Monitor Hub / Connect Hub / XML Hub / Task Hub / Drive Hub / App Hub (Mais)",
   "definicao": "módulos do Hubstrom."
  },
  {
   "termo": "Recorrência",
   "definicao": "repetir o processo todo mês."
  },
  {
   "termo": "Execução em cascata",
   "definicao": "tarefas em ordem obrigatória."
  },
  {
   "termo": "Carteira de clientes",
   "definicao": "relação de clientes sob a responsabilidade de um colaborador."
  },
  {
   "termo": "Categoria de contato × categoria de clientes",
   "definicao": "a primeira define quem recebe cada imposto; a segunda é um filtro para aplicar processos."
  }
 ],
 "perguntas": [
  {
   "source": "manual",
   "id": "q001",
   "lessonId": "P1-L1",
   "type": "mc",
   "prompt": "Quais perfis de acesso podem ser atribuídos a um colaborador?",
   "options": [
    "Administrador, gestor ou colaborador",
    "Somente administrador",
    "Gestor e cliente",
    "Visitante e administrador"
   ],
   "answer": 0,
   "explanation": "No cadastro de colaborador, as informações de acesso permitem administrador, gestor ou colaborador."
  },
  {
   "source": "manual",
   "id": "q002",
   "lessonId": "P1-L3",
   "type": "mc",
   "prompt": "Por que o certificado digital do escritório é adicionado primeiro?",
   "options": [
    "Contém as procurações e-CAC dos clientes e permite trazer as guias de impostos",
    "Serve só para trocar a senha",
    "Define a cor do sistema",
    "Cadastra os clientes em lote"
   ],
   "answer": 0,
   "explanation": "O certificado do escritório sobe as procurações usadas para trazer guias."
  },
  {
   "source": "manual",
   "id": "q003",
   "lessonId": "P1-L4",
   "type": "mc",
   "prompt": "Qual a principal vantagem de enviar a guia por link em vez de anexo?",
   "options": [
    "Rastrear se o cliente visualizou",
    "Enviar mais rápido",
    "Usar menos espaço",
    "Evitar o WhatsApp"
   ],
   "answer": 0,
   "explanation": "Só o envio por link permite rastrear visualização."
  },
  {
   "source": "manual",
   "id": "q004",
   "lessonId": "P1-L5",
   "type": "case",
   "prompt": "Sua equipe conclui todas as guias do DAS até o dia 14. Qual a melhor data de envio?",
   "options": [
    "Dia 15",
    "Dia 10",
    "Dia 14, às 7h",
    "Qualquer dia do mês"
   ],
   "answer": 0,
   "explanation": "Exemplo do vídeo: entrega até o dia 14, envio agendado para o dia 15."
  },
  {
   "source": "manual",
   "id": "q005",
   "lessonId": "P1-L6",
   "type": "where",
   "prompt": "Onde cadastrar vários clientes de uma vez?",
   "options": [
    "Clientes > Meus clientes > Ações > Adicionar clientes em lote",
    "Equipe > Adicionar colaborador",
    "Envios > Conectar meio de disparo",
    "Departamento > Novo"
   ],
   "answer": 0,
   "explanation": "Baixe o modelo de planilha, preencha e suba o arquivo."
  },
  {
   "source": "manual",
   "id": "q006",
   "lessonId": "P2-L1",
   "type": "case",
   "prompt": "O cliente entregou o PGDAS depois da data de agendamento e a guia não saiu. O que fazer?",
   "options": [
    "Gerar ou verificar em lote > Gerar e enviar novas guias",
    "Esperar o próximo mês",
    "Reenviar a mensagem de WhatsApp",
    "Remover o cliente do monitoramento"
   ],
   "answer": 0,
   "explanation": "A guia não é emitida sozinha após o agendamento; faça atualização manual (conta no limite mensal do plano)."
  },
  {
   "source": "manual",
   "id": "q007",
   "lessonId": "P2-L1",
   "type": "tf",
   "prompt": "O Monitor Hub entrega a declaração do Simples Nacional.",
   "options": [
    "Verdadeiro",
    "Falso"
   ],
   "answer": 1,
   "explanation": "A ferramenta só emite a guia; a declaração precisa já estar entregue."
  },
  {
   "source": "manual",
   "id": "q008",
   "lessonId": "P2-L3",
   "type": "mc",
   "prompt": "Como é a guia enviada pela aba DCTF Web?",
   "options": [
    "Unificada: EFD-Reinf, eSocial e MIT, vencimento dia 20",
    "Só eSocial, vencimento dia 10",
    "Uma guia por obrigação",
    "Somente PGDAS"
   ],
   "answer": 0,
   "explanation": "A guia é unificada e tem vencimento no dia 20 (conferir)."
  },
  {
   "source": "manual",
   "id": "q009",
   "lessonId": "P2-L5",
   "type": "mc",
   "prompt": "Quantas guias pendentes o Parcelamentos traz, e o que acontece se houver mais?",
   "options": [
    "Até 6; acima disso não emite guias",
    "Até 3; emite todas",
    "Até 12; emite em lote",
    "Sem limite"
   ],
   "answer": 0,
   "explanation": "O sistema traz as últimas 6 guias pendentes e não emite se houver mais de 6 pendências."
  },
  {
   "source": "manual",
   "id": "q010",
   "lessonId": "P2-L6",
   "type": "mc",
   "prompt": "Quais certidões o Hubstrom emite e envia na Situação Fiscal?",
   "options": [
    "CND federal e estadual",
    "Somente CND municipal",
    "Certidão de casamento",
    "Nenhuma"
   ],
   "answer": 0,
   "explanation": "Emite CND federal e estadual."
  },
  {
   "source": "manual",
   "id": "q011",
   "lessonId": "P2-L7",
   "type": "mc",
   "prompt": "Com que frequência as caixas postais são atualizadas?",
   "options": [
    "e-CAC diariamente; FGTS e DET na data de agendamento",
    "Todas semanalmente",
    "Todas diariamente",
    "Todas só manualmente"
   ],
   "answer": 0,
   "explanation": "e-CAC é diária; FGTS e DET seguem o agendamento."
  },
  {
   "source": "manual",
   "id": "q012",
   "lessonId": "P3-L2",
   "type": "mc",
   "prompt": "Como as pastas devem ser nomeadas no envio de pastas em lote?",
   "options": [
    "CNPJ do cliente, sem ponto e sem traço",
    "Nome fantasia",
    "Razão social com acentos",
    "Número da nota"
   ],
   "answer": 0,
   "explanation": "O sistema identifica o cliente pelo nome da pasta."
  },
  {
   "source": "manual",
   "id": "q013",
   "lessonId": "P3-L4",
   "type": "mc",
   "prompt": "Quantos WhatsApps podem ser conectados no Connect Hub?",
   "options": [
    "Professional: 1; Enterprise: 3",
    "Todos: 1",
    "Professional: 3; Enterprise: 10",
    "Sem limite"
   ],
   "answer": 0,
   "explanation": "Conferir com o Hubstrom, pois planos mudam."
  },
  {
   "source": "manual",
   "id": "q014",
   "lessonId": "P4-L1",
   "type": "mc",
   "prompt": "Até qual série o XML Hub busca notas sem configuração extra?",
   "options": [
    "Até a 10ª série",
    "Até a 3ª",
    "Até a 20ª",
    "Todas"
   ],
   "answer": 0,
   "explanation": "A partir da 11ª série é preciso configurar a saída."
  },
  {
   "source": "manual",
   "id": "q015",
   "lessonId": "P4-L2",
   "type": "mc",
   "prompt": "Quais as duas formas de incluir XMLs antigos?",
   "options": [
    "Upload pela nuvem e busca por chave de acesso",
    "Só e-mail",
    "Só planilha",
    "Só WhatsApp"
   ],
   "answer": 0,
   "explanation": "Ícone de nuvem (arrastar) ou Buscar NFE por chave."
  },
  {
   "source": "manual",
   "id": "q016",
   "lessonId": "P4-L11",
   "type": "mc",
   "prompt": "O que o simulador da reforma tributária compara?",
   "options": [
    "Impacto de CBS e IBS × impacto do DAS",
    "Lucro × prejuízo",
    "DAS × ICMS",
    "IR × CSLL"
   ],
   "answer": 0,
   "explanation": "A simulação só considera esses dois impactos."
  },
  {
   "source": "manual",
   "id": "q017",
   "lessonId": "P5-L2",
   "type": "mc",
   "prompt": "O que significa executar um processo em cascata?",
   "options": [
    "A 2ª tarefa só pode ser feita depois da 1ª, e assim por diante",
    "Todas ao mesmo tempo",
    "Só o gestor executa",
    "As tarefas se repetem"
   ],
   "answer": 0,
   "explanation": "Opção da aba Tarefas do modelo."
  },
  {
   "source": "manual",
   "id": "q018",
   "lessonId": "P5-L3",
   "type": "mc",
   "prompt": "O que é preciso ao dispensar uma tarefa?",
   "options": [
    "Informar uma justificativa (fica em Comentários)",
    "Apagar o processo",
    "Pedir aprovação do cliente",
    "Nada"
   ],
   "answer": 0,
   "explanation": "Ex.: o cliente não teve movimento no mês."
  },
  {
   "source": "manual",
   "id": "q019",
   "lessonId": "P5-L3",
   "type": "mc",
   "prompt": "Quando os documentos anexados a um processo são enviados ao cliente?",
   "options": [
    "Depois que o processo estiver concluído",
    "Assim que são anexados",
    "No fim do mês",
    "Nunca automaticamente"
   ],
   "answer": 0,
   "explanation": "Por WhatsApp, e-mail e chat do aplicativo, conforme contatos cadastrados."
  },
  {
   "source": "manual",
   "id": "q020",
   "lessonId": "P6-L1",
   "type": "where",
   "prompt": "Qual o caminho para compartilhar uma pasta com o cliente?",
   "options": [
    "Clientes > Ações > Compartilhar com o cliente > Compartilhar pastas",
    "Favoritos > Novo",
    "Lixeira > Restaurar",
    "WhatsApp > Backup"
   ],
   "answer": 0,
   "explanation": "O cliente passa a ver os documentos no aplicativo."
  },
  {
   "source": "manual",
   "id": "q021",
   "lessonId": "P6-L1",
   "type": "mc",
   "prompt": "Por quanto tempo um documento excluído fica na lixeira?",
   "options": [
    "Até 20 dias",
    "7 dias",
    "90 dias",
    "Para sempre"
   ],
   "answer": 0,
   "explanation": "Depois é excluído definitivamente de forma automática."
  },
  {
   "source": "manual",
   "id": "q022",
   "lessonId": "P7-L1",
   "type": "mc",
   "prompt": "Quais informações o cliente precisa para entrar no aplicativo?",
   "options": [
    "CNPJ e senha disponibilizada pela ferramenta",
    "E-mail e CPF",
    "Só o link",
    "Código do contador"
   ],
   "answer": 0,
   "explanation": "Dá para enviar os acessos em lote por WhatsApp e/ou e-mail."
  },
  {
   "source": "manual",
   "id": "q023",
   "lessonId": "P7-L1",
   "type": "mc",
   "prompt": "O que o App Hub Mais permite ao cliente?",
   "options": [
    "Emitir nota fiscal de serviço",
    "Baixar XMLs",
    "Trocar o escritório",
    "Conectar WhatsApp"
   ],
   "answer": 0,
   "explanation": "Custo adicional por cliente por mês (conferir valor)."
  },
  {
   "source": "manual",
   "id": "q024",
   "lessonId": "P7-L1",
   "type": "where",
   "prompt": "Como ver o aplicativo exatamente como o cliente vê?",
   "options": [
    "Três pontinhos do cliente > Acessar conta",
    "Permissões > Salvar",
    "Bloquear acesso",
    "Enviar acesso em lote"
   ],
   "answer": 0,
   "explanation": "Mostra a visão que o cliente tem."
  },
  {
   "id": "c-P1-L1-1",
   "lessonId": "P1-L1",
   "type": "cloze",
   "source": "cloze",
   "prompt": "Preencha _____.",
   "options": [
    "nome, telefone, e-mail e departamento",
    "informações de acesso",
    "administrador, gestor ou colaborador",
    "foto"
   ],
   "answer": 0,
   "explanation": "A resposta está no texto da lição: \"Preencha nome, telefone, e-mail e departamento.\""
  },
  {
   "id": "c-P1-L1-2",
   "lessonId": "P1-L1",
   "type": "cloze",
   "source": "cloze",
   "prompt": "Em _____, escolha o perfil: **administrador, gestor ou colaborador**.",
   "options": [
    "administrador, gestor ou colaborador",
    "informações de acesso",
    "foto",
    "senha"
   ],
   "answer": 1,
   "explanation": "A resposta está no texto da lição: \"Em informações de acesso, escolha o perfil: administrador, gestor ou colaborador.\""
  },
  {
   "id": "o-P1-L1",
   "lessonId": "P1-L1",
   "type": "order",
   "source": "ordem",
   "prompt": "Ordene os passos: Equipe",
   "options": [
    "Abra a aba Equipe.",
    "Clique em Adicionar colaborador.",
    "Preencha nome, telefone, e-mail e departamento.",
    "Em informações de acesso, escolha o perfil: administrador, gestor ou colaborador.",
    "Adicione ou remova a foto e defina a senha de acesso.",
    "Clique em Salvar e repita para toda a equipe."
   ],
   "answer": 0,
   "explanation": "Sequência conforme o passo a passo da lição."
  },
  {
   "id": "c-P1-L2-1",
   "lessonId": "P1-L2",
   "type": "cloze",
   "source": "cloze",
   "prompt": "Abra a aba _____: já existem alguns **departamentos pré-definidos**.",
   "options": [
    "Departamento",
    "Equipe",
    "Adicionar colaborador",
    "nome, telefone, e-mail e departamento"
   ],
   "answer": 0,
   "explanation": "A resposta está no texto da lição: \"Abra a aba Departamento: já existem alguns departamentos pré-definidos.\""
  },
  {
   "id": "c-P1-L2-2",
   "lessonId": "P1-L2",
   "type": "cloze",
   "source": "cloze",
   "prompt": "Clique em um departamento para editar _____ e **colaboradores** (adicionar ou remover).",
   "options": [
    "Adicionar colaborador",
    "nome, cor, gestor",
    "nome, telefone, e-mail e departamento",
    "informações de acesso"
   ],
   "answer": 1,
   "explanation": "A resposta está no texto da lição: \"Clique em um departamento para editar nome, cor, gestor e colaboradores (adicionar ou remover).\""
  },
  {
   "id": "o-P1-L2",
   "lessonId": "P1-L2",
   "type": "order",
   "source": "ordem",
   "prompt": "Ordene os passos: Departamentos",
   "options": [
    "Abra a aba Departamento: já existem alguns departamentos pré-definidos.",
    "Clique em um departamento para editar nome, cor, gestor e colaboradores (adicionar ou remover).",
    "Salve as alterações. Vale para todos os departamentos.",
    "Se faltar o departamento que você precisa, crie um novo."
   ],
   "answer": 0,
   "explanation": "Sequência conforme o passo a passo da lição."
  },
  {
   "id": "c-P1-L3-1",
   "lessonId": "P1-L3",
   "type": "cloze",
   "source": "cloze",
   "prompt": "Clique na _____ do topo e em **Configurações**.",
   "options": [
    "engrenagem",
    "Equipe",
    "Adicionar colaborador",
    "nome, telefone, e-mail e departamento"
   ],
   "answer": 0,
   "explanation": "A resposta está no texto da lição: \"Clique na engrenagem do topo e em Configurações.\""
  },
  {
   "id": "c-P1-L3-2",
   "lessonId": "P1-L3",
   "type": "cloze",
   "source": "cloze",
   "prompt": "Clique em _____ (da contabilidade).",
   "options": [
    "Adicionar colaborador",
    "Adicionar certificado digital",
    "nome, telefone, e-mail e departamento",
    "informações de acesso"
   ],
   "answer": 1,
   "explanation": "A resposta está no texto da lição: \"Clique em Adicionar certificado digital (da contabilidade).\""
  },
  {
   "id": "o-P1-L3",
   "lessonId": "P1-L3",
   "type": "order",
   "source": "ordem",
   "prompt": "Ordene os passos: Configurações gerais (certificado digital do escritório)",
   "options": [
    "Clique na engrenagem do topo e em Configurações.",
    "Clique em Adicionar certificado digital (da contabilidade).",
    "Arraste ou solte o arquivo, informe a senha do certificado e salve.",
    "O sistema sobe o certificado e as procurações."
   ],
   "answer": 0,
   "explanation": "Sequência conforme o passo a passo da lição."
  },
  {
   "id": "c-P1-L4-1",
   "lessonId": "P1-L4",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ `Conectar meio de disparo` → leia o **QR code** com o WhatsApp.",
   "options": [
    "WhatsApp:",
    "Equipe",
    "Adicionar colaborador",
    "nome, telefone, e-mail e departamento"
   ],
   "answer": 0,
   "explanation": "A resposta está no texto da lição: \"WhatsApp: `Conectar meio de disparo` → leia o QR code com o WhatsApp.\""
  },
  {
   "id": "c-P1-L4-2",
   "lessonId": "P1-L4",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ `Configurar e-mail` → escolha **domínio próprio do Hubstrom** (sai por um e-mail deles) **ou domínio personalizado** (sai do e-mail do escritório; informe e-mail, senha, **servidor** e **porta**).",
   "options": [
    "Adicionar colaborador",
    "E-mail de disparo:",
    "nome, telefone, e-mail e departamento",
    "informações de acesso"
   ],
   "answer": 1,
   "explanation": "A resposta está no texto da lição: \"E-mail de disparo: `Configurar e-mail` → escolha domínio próprio do Hubstrom (sai por um e-mail deles) ou domínio personalizado (sai do e-mail do escritório; informe e-mail, senha, servidor e porta).\""
  },
  {
   "id": "o-P1-L4",
   "lessonId": "P1-L4",
   "type": "order",
   "source": "ordem",
   "prompt": "Ordene os passos: Envios",
   "options": [
    "WhatsApp: `Conectar meio de disparo` → leia o QR code com o WhatsApp.",
    "E-mail de disparo: `Configurar e-mail` → escolha domínio próprio do Hubstrom (sai por um e-mail deles) ou domínio personalizado (sai do e-mail do escritório; informe e-mail, senha, servidor e porta).",
    "Escolha o formato do envio: link ou anexo.",
    "Ajuste horários de envio.",
    "Ative, se quiser, o lembrete de leitura da guia e defina o intervalo.",
    "Edite o corpo do e-mail por imposto e a aparência (logo e cores)."
   ],
   "answer": 0,
   "explanation": "Sequência conforme o passo a passo da lição."
  },
  {
   "id": "c-P1-L5-1",
   "lessonId": "P1-L5",
   "type": "cloze",
   "source": "cloze",
   "prompt": "Abra _____ (ligado ao **Monitor Hub**, que envia impostos aos clientes).",
   "options": [
    "Agendamentos",
    "Equipe",
    "Adicionar colaborador",
    "nome, telefone, e-mail e departamento"
   ],
   "answer": 0,
   "explanation": "A resposta está no texto da lição: \"Abra Agendamentos (ligado ao Monitor Hub, que envia impostos aos clientes).\""
  },
  {
   "id": "c-P1-L5-2",
   "lessonId": "P1-L5",
   "type": "cloze",
   "source": "cloze",
   "prompt": "Defina a _____ (cada imposto pode ter uma data diferente).",
   "options": [
    "Adicionar colaborador",
    "data de envio de cada imposto",
    "nome, telefone, e-mail e departamento",
    "informações de acesso"
   ],
   "answer": 1,
   "explanation": "A resposta está no texto da lição: \"Defina a data de envio de cada imposto (cada imposto pode ter uma data diferente).\""
  },
  {
   "id": "o-P1-L5",
   "lessonId": "P1-L5",
   "type": "order",
   "source": "ordem",
   "prompt": "Ordene os passos: Agendamentos",
   "options": [
    "Abra Agendamentos (ligado ao Monitor Hub, que envia impostos aos clientes).",
    "Defina a data de envio de cada imposto (cada imposto pode ter uma data diferente).",
    "Defina a categoria de contato que recebe cada imposto (setor dentro da empresa do cliente)."
   ],
   "answer": 0,
   "explanation": "Sequência conforme o passo a passo da lição."
  },
  {
   "id": "c-P1-L6-1",
   "lessonId": "P1-L6",
   "type": "cloze",
   "source": "cloze",
   "prompt": "com os certificados no sistema, o Hubstrom _____ dos certificados e das **procurações e-CAC**.",
   "options": [
    "monitora o vencimento",
    "informações de acesso",
    "administrador, gestor ou colaborador",
    "foto"
   ],
   "answer": 0,
   "explanation": "A resposta está no texto da lição: \"com os certificados no sistema, o Hubstrom monitora o vencimento dos certificados e das procurações e-CAC.\""
  },
  {
   "id": "c-P1-L7-1",
   "lessonId": "P1-L7",
   "type": "cloze",
   "source": "cloze",
   "prompt": "Total de _____, **certificados ativos**, **procurações e-CAC ativas**, certificados e procurações **vencendo**.",
   "options": [
    "clientes",
    "Adicionar colaborador",
    "nome, telefone, e-mail e departamento",
    "informações de acesso"
   ],
   "answer": 0,
   "explanation": "A resposta está no texto da lição: \"Total de clientes, certificados ativos, procurações e-CAC ativas, certificados e procurações vencendo.\""
  },
  {
   "id": "c-P1-L7-2",
   "lessonId": "P1-L7",
   "type": "cloze",
   "source": "cloze",
   "prompt": "Distribuição por _____ e **natureza jurídica**; **crescimento** da base; **últimos clientes cadastrados**.",
   "options": [
    "nome, telefone, e-mail e departamento",
    "estado, região, regime tributário",
    "informações de acesso",
    "administrador, gestor ou colaborador"
   ],
   "answer": 1,
   "explanation": "A resposta está no texto da lição: \"Distribuição por estado, região, regime tributário e natureza jurídica; crescimento da base; últimos clientes cadastrados.\""
  },
  {
   "id": "c-P2-L1-1",
   "lessonId": "P2-L1",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ a primeira aba é o **dashboard**; a aba **Simples Nacional** envia **PGDAS-D e PGMEI** automaticamente.",
   "options": [
    "Estrutura:",
    "dashboard",
    "Simples Nacional",
    "PGDAS-D e PGMEI"
   ],
   "answer": 0,
   "explanation": "A resposta está no texto da lição: \"Estrutura: a primeira aba é o dashboard; a aba Simples Nacional envia PGDAS-D e PGMEI automaticamente.\""
  },
  {
   "id": "c-P2-L1-2",
   "lessonId": "P2-L1",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ `Associar clientes` → selecione → **Adicionar selecionados**.",
   "options": [
    "dashboard",
    "Associar clientes:",
    "Simples Nacional",
    "PGDAS-D e PGMEI"
   ],
   "answer": 1,
   "explanation": "A resposta está no texto da lição: \"Associar clientes: `Associar clientes` → selecione → Adicionar selecionados.\""
  },
  {
   "id": "c-P2-L2-1",
   "lessonId": "P2-L2",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ (`Ações (três pontos)`): últimos **12 meses**; escolha o **período**; **Baixar PDF**; selecione o **contador e o CRC** que assinam; o arquivo vem **já assinado**.",
   "options": [
    "Relatório de faturamento",
    "Estrutura:",
    "dashboard",
    "Simples Nacional"
   ],
   "answer": 0,
   "explanation": "A resposta está no texto da lição: \"Relatório de faturamento (`Ações (três pontos)`): últimos 12 meses; escolha o período; Baixar PDF; selecione o contador e o CRC que assinam; o arquivo vem já assinado.\""
  },
  {
   "id": "c-P2-L2-2",
   "lessonId": "P2-L2",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ por **tipo de sublimite**.",
   "options": [
    "dashboard",
    "Filtro:",
    "Simples Nacional",
    "PGDAS-D e PGMEI"
   ],
   "answer": 1,
   "explanation": "A resposta está no texto da lição: \"Filtro: por tipo de sublimite.\""
  },
  {
   "id": "c-P2-L3-1",
   "lessonId": "P2-L3",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ comprovante de pagamento, categoria, origem, tipo, busca e valor. **Ver débitos** mostra os impostos que compõem a guia. Baixe a **guia do período**, a **declaração** ou o **extrato**.",
   "options": [
    "Histórico de busca (lupa):",
    "Estrutura:",
    "dashboard",
    "Simples Nacional"
   ],
   "answer": 0,
   "explanation": "A resposta está no texto da lição: \"Histórico de busca (lupa): comprovante de pagamento, categoria, origem, tipo, busca e valor. Ver débitos mostra os impostos que compõem a guia. Baixe a guia do período, a declaração ou o extrato.\""
  },
  {
   "id": "c-P2-L3-2",
   "lessonId": "P2-L3",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ no **Simples Nacional** o sistema **só emite a guia**; na **DCTF Web** ele também **transmite**.",
   "options": [
    "dashboard",
    "Diferença importante:",
    "Simples Nacional",
    "PGDAS-D e PGMEI"
   ],
   "answer": 1,
   "explanation": "A resposta está no texto da lição: \"Diferença importante: no Simples Nacional o sistema só emite a guia; na DCTF Web ele também transmite.\""
  },
  {
   "id": "c-P2-L4-1",
   "lessonId": "P2-L4",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ **procuração do cliente** para consultar o FGTS Digital.",
   "options": [
    "Requisito:",
    "Estrutura:",
    "dashboard",
    "Simples Nacional"
   ],
   "answer": 0,
   "explanation": "A resposta está no texto da lição: \"Requisito: procuração do cliente para consultar o FGTS Digital.\""
  },
  {
   "id": "c-P2-L4-2",
   "lessonId": "P2-L4",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ colaboradores **ativos**, **folha de pagamento**, **média salarial**, **total de FGTS recolhido no mês**, **remuneração total dos últimos 6 meses**, situação (**ativos, afastados, desligados**), **rescisões e motivos**, **recolhimentos mensais**.",
   "options": [
    "dashboard",
    "Histórico de busca (lupa):",
    "Simples Nacional",
    "PGDAS-D e PGMEI"
   ],
   "answer": 1,
   "explanation": "A resposta está no texto da lição: \"Histórico de busca (lupa): colaboradores ativos, folha de pagamento, média salarial, total de FGTS recolhido no mês, remuneração total dos últimos 6 meses, situação (ativos, afastados, desligados), rescisões e motivos, recolhimentos mensais.\""
  },
  {
   "id": "c-P2-L5-1",
   "lessonId": "P2-L5",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ `Associar clientes` (vale para **todos** os parcelamentos). Só depois o sistema começa a enviar as guias.",
   "options": [
    "Preparação:",
    "Estrutura:",
    "dashboard",
    "Simples Nacional"
   ],
   "answer": 0,
   "explanation": "A resposta está no texto da lição: \"Preparação: `Associar clientes` (vale para todos os parcelamentos). Só depois o sistema começa a enviar as guias.\""
  },
  {
   "id": "c-P2-L5-2",
   "lessonId": "P2-L5",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ **Simples Nacional** (inclui MEI), **PGFN** (busca pelo **código de referência**), **Receita Federal** (**Simples Previdenciário** e **Não Previdenciário**) e **Especiais**.",
   "options": [
    "dashboard",
    "Sub-abas:",
    "Simples Nacional",
    "PGDAS-D e PGMEI"
   ],
   "answer": 1,
   "explanation": "A resposta está no texto da lição: \"Sub-abas: Simples Nacional (inclui MEI), PGFN (busca pelo código de referência), Receita Federal (Simples Previdenciário e Não Previdenciário) e Especiais.\""
  },
  {
   "id": "c-P2-L6-1",
   "lessonId": "P2-L6",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ **Relatório fiscal**, **Certidões**, **Comprovantes**.",
   "options": [
    "Três áreas:",
    "Estrutura:",
    "dashboard",
    "Simples Nacional"
   ],
   "answer": 0,
   "explanation": "A resposta está no texto da lição: \"Três áreas: Relatório fiscal, Certidões, Comprovantes.\""
  },
  {
   "id": "c-P2-L6-2",
   "lessonId": "P2-L6",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ o mesmo do **e-CAC**; `Ações > histórico de busca` lista os emitidos; **Arquivo** baixa para enviar ao cliente.",
   "options": [
    "dashboard",
    "Relatório fiscal:",
    "Simples Nacional",
    "PGDAS-D e PGMEI"
   ],
   "answer": 1,
   "explanation": "A resposta está no texto da lição: \"Relatório fiscal: o mesmo do e-CAC; `Ações > histórico de busca` lista os emitidos; Arquivo baixa para enviar ao cliente.\""
  },
  {
   "id": "c-P2-L7-1",
   "lessonId": "P2-L7",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ **e-CAC**, **FGTS** e **DET** (Domicílio Eletrônico Trabalhista). Dá para **abrir e ler** a mensagem no sistema.",
   "options": [
    "Caixas monitoradas:",
    "Estrutura:",
    "dashboard",
    "Simples Nacional"
   ],
   "answer": 0,
   "explanation": "A resposta está no texto da lição: \"Caixas monitoradas: e-CAC, FGTS e DET (Domicílio Eletrônico Trabalhista). Dá para abrir e ler a mensagem no sistema.\""
  },
  {
   "id": "c-P2-L7-2",
   "lessonId": "P2-L7",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ na **data de agendamento**.",
   "options": [
    "PGDAS-D e PGMEI",
    "FGTS e DET:",
    "Associar clientes:",
    "Adicionar selecionados"
   ],
   "answer": 1,
   "explanation": "A resposta está no texto da lição: \"FGTS e DET: na data de agendamento.\""
  },
  {
   "id": "c-P2-L8-1",
   "lessonId": "P2-L8",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____; é uma aba de **monitoramento**.",
   "options": [
    "sem configuração",
    "Estrutura:",
    "dashboard",
    "Simples Nacional"
   ],
   "answer": 0,
   "explanation": "A resposta está no texto da lição: \"sem configuração; é uma aba de monitoramento.\""
  },
  {
   "id": "c-P2-L8-2",
   "lessonId": "P2-L8",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ **situação da declaração**, **última declaração**, **cliente**, **última busca**. Declarações acompanhadas: **PGDAS-D, DCTF Web, FGTS, DEFIS e DIRF**.",
   "options": [
    "dashboard",
    "Mostra:",
    "Simples Nacional",
    "PGDAS-D e PGMEI"
   ],
   "answer": 1,
   "explanation": "A resposta está no texto da lição: \"Mostra: situação da declaração, última declaração, cliente, última busca. Declarações acompanhadas: PGDAS-D, DCTF Web, FGTS, DEFIS e DIRF.\""
  },
  {
   "id": "c-P3-L1-1",
   "lessonId": "P3-L1",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ **sonora** (escolha o som), **visual** (permita as notificações no **navegador**) e **avançadas** (**intervalo** entre notificações).",
   "options": [
    "Notificações:",
    "sonora",
    "visual",
    "navegador"
   ],
   "answer": 0,
   "explanation": "A resposta está no texto da lição: \"Notificações: sonora (escolha o som), visual (permita as notificações no navegador) e avançadas (intervalo entre notificações).\""
  },
  {
   "id": "c-P3-L1-2",
   "lessonId": "P3-L1",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ **acesso completo** (todas as conversas), **somente URA** (só o que foi designado ao seu setor), **não ver**.",
   "options": [
    "sonora",
    "Permissões de acesso (por colaborador):",
    "visual",
    "navegador"
   ],
   "answer": 1,
   "explanation": "A resposta está no texto da lição: \"Permissões de acesso (por colaborador): acesso completo (todas as conversas), somente URA (só o que foi designado ao seu setor), não ver.\""
  },
  {
   "id": "c-P3-L2-1",
   "lessonId": "P3-L2",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ envie **arquivos, áudios, fotos**; gere **sugestão de resposta com IA**.",
   "options": [
    "Conversas:",
    "Notificações:",
    "sonora",
    "visual"
   ],
   "answer": 0,
   "explanation": "A resposta está no texto da lição: \"Conversas: envie arquivos, áudios, fotos; gere sugestão de resposta com IA.\""
  },
  {
   "id": "c-P3-L2-2",
   "lessonId": "P3-L2",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____",
   "options": [
    "sonora",
    "Ações com IA (canto superior direito):",
    "visual",
    "navegador"
   ],
   "answer": 1,
   "explanation": "A resposta está no texto da lição: \"Ações com IA (canto superior direito):\""
  },
  {
   "id": "c-P3-L3-1",
   "lessonId": "P3-L3",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ **notificação sonora** (som e volume), **visual**, **botão de nostalgia** (chamar atenção, como no MSN; chacoalha a tela do colega), **avançadas** (intervalo), **mini chat**.",
   "options": [
    "Configurações:",
    "Notificações:",
    "sonora",
    "visual"
   ],
   "answer": 0,
   "explanation": "A resposta está no texto da lição: \"Configurações: notificação sonora (som e volume), visual, botão de nostalgia (chamar atenção, como no MSN; chacoalha a tela do colega), avançadas (intervalo), mini chat.\""
  },
  {
   "id": "c-P3-L3-2",
   "lessonId": "P3-L3",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ **canal** (escritório inteiro), **grupos privados** (setores), **conversas individuais**, **ligação**, **chamada de vídeo**, **emojis**, **arquivos**, **áudio**.",
   "options": [
    "sonora",
    "Funcionalidades:",
    "visual",
    "navegador"
   ],
   "answer": 1,
   "explanation": "A resposta está no texto da lição: \"Funcionalidades: canal (escritório inteiro), grupos privados (setores), conversas individuais, ligação, chamada de vídeo, emojis, arquivos, áudio.\""
  },
  {
   "id": "c-P3-L4-1",
   "lessonId": "P3-L4",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ `três pontos > Mais opções > Novo telefone` → leia o **QR code** → confirme. O sistema **espelha** suas conversas.",
   "options": [
    "Conectar:",
    "Notificações:",
    "sonora",
    "visual"
   ],
   "answer": 0,
   "explanation": "A resposta está no texto da lição: \"Conectar: `três pontos > Mais opções > Novo telefone` → leia o QR code → confirme. O sistema espelha suas conversas.\""
  },
  {
   "id": "c-P3-L4-2",
   "lessonId": "P3-L4",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ ações de IA (resumir, satisfação, sugestões **profissionais** e **amigáveis**); arquivos/emojis/áudios; **desativar a URA numa conversa** (três pontos); **listas de transmissão** (ver contatos, listas, criar, **agendar transmissão** com data, horário, texto e anexo); **nova conversa** (ícone verde: nome, telefone, mensagem).",
   "options": [
    "visual",
    "Funcionalidades:",
    "navegador",
    "avançadas"
   ],
   "answer": 1,
   "explanation": "A resposta está no texto da lição: \"Funcionalidades: ações de IA (resumir, satisfação, sugestões profissionais e amigáveis); arquivos/emojis/áudios; desativar a URA numa conversa (três pontos); listas de transmissão (ver contatos, listas, criar, agendar transmissão com data, horário, texto e anexo); nova conversa (ícone verde: nome, telefone, mensagem).\""
  },
  {
   "id": "c-P4-L1-1",
   "lessonId": "P4-L1",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ `Ações > Adicionar ao monitoramento` → selecione os clientes.",
   "options": [
    "Adicionar clientes ao monitoramento (Central do XML):",
    "Certificado:",
    "certificado digital do cliente",
    "não busca as notas"
   ],
   "answer": 0,
   "explanation": "A resposta está no texto da lição: \"Adicionar clientes ao monitoramento (Central do XML): `Ações > Adicionar ao monitoramento` → selecione os clientes.\""
  },
  {
   "id": "c-P4-L1-2",
   "lessonId": "P4-L1",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ sem o **certificado digital do cliente**, o sistema **não busca as notas**; aparece um **ícone de atenção** → clique e **arraste ou solte** o certificado.",
   "options": [
    "certificado digital do cliente",
    "Certificado:",
    "não busca as notas",
    "ícone de atenção"
   ],
   "answer": 1,
   "explanation": "A resposta está no texto da lição: \"Certificado: sem o certificado digital do cliente, o sistema não busca as notas; aparece um ícone de atenção → clique e arraste ou solte o certificado.\""
  },
  {
   "id": "c-P4-L2-1",
   "lessonId": "P4-L2",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ clique no ícone de **nuvem** (canto direito) e **arraste ou solte** os XMLs.",
   "options": [
    "Upload direto:",
    "Certificado:",
    "certificado digital do cliente",
    "não busca as notas"
   ],
   "answer": 0,
   "explanation": "A resposta está no texto da lição: \"Upload direto: clique no ícone de nuvem (canto direito) e arraste ou solte os XMLs.\""
  },
  {
   "id": "c-P4-L2-2",
   "lessonId": "P4-L2",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ `Buscar NFE por chave` → informe as **chaves de acesso**.",
   "options": [
    "certificado digital do cliente",
    "Busca por chave de acesso:",
    "não busca as notas",
    "ícone de atenção"
   ],
   "answer": 1,
   "explanation": "A resposta está no texto da lição: \"Busca por chave de acesso: `Buscar NFE por chave` → informe as chaves de acesso.\""
  },
  {
   "id": "c-P4-L3-1",
   "lessonId": "P4-L3",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ **quantidade de clientes**, **total de XMLs baixados**, **XMLs baixados no mês**, **limite de XMLs** e **quantos estão na fila**.",
   "options": [
    "Painel:",
    "Adicionar clientes ao monitoramento (Central do XML):",
    "Certificado:",
    "certificado digital do cliente"
   ],
   "answer": 0,
   "explanation": "A resposta está no texto da lição: \"Painel: quantidade de clientes, total de XMLs baixados, XMLs baixados no mês, limite de XMLs e quantos estão na fila.\""
  },
  {
   "id": "c-P4-L3-2",
   "lessonId": "P4-L3",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ `três pontos (canto direito) > Remover cliente` → o sistema **não captura mais** os XMLs dele.",
   "options": [
    "Certificado:",
    "Remover cliente:",
    "certificado digital do cliente",
    "não busca as notas"
   ],
   "answer": 1,
   "explanation": "A resposta está no texto da lição: \"Remover cliente: `três pontos (canto direito) > Remover cliente` → o sistema não captura mais os XMLs dele.\""
  },
  {
   "id": "c-P4-L4-1",
   "lessonId": "P4-L4",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ **situação, competência, etiqueta, período**.",
   "options": [
    "Filtros:",
    "Adicionar clientes ao monitoramento (Central do XML):",
    "Certificado:",
    "certificado digital do cliente"
   ],
   "answer": 0,
   "explanation": "A resposta está no texto da lição: \"Filtros: situação, competência, etiqueta, período.\""
  },
  {
   "id": "c-P4-L4-2",
   "lessonId": "P4-L4",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ **exportar para planilha** (conferência), **baixar PDF ou XML**, **manifestar** a nota, **adicionar etiquetas**.",
   "options": [
    "Certificado:",
    "Ações:",
    "certificado digital do cliente",
    "não busca as notas"
   ],
   "answer": 1,
   "explanation": "A resposta está no texto da lição: \"Ações: exportar para planilha (conferência), baixar PDF ou XML, manifestar a nota, adicionar etiquetas.\""
  },
  {
   "id": "c-P4-L5-1",
   "lessonId": "P4-L5",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ o Hubstrom mantém os XMLs numa **pasta local**.",
   "options": [
    "Para Alterdata e Domínio (sistema contábil):",
    "Adicionar clientes ao monitoramento (Central do XML):",
    "Certificado:",
    "certificado digital do cliente"
   ],
   "answer": 0,
   "explanation": "A resposta está no texto da lição: \"Para Alterdata e Domínio (sistema contábil): o Hubstrom mantém os XMLs numa pasta local.\""
  },
  {
   "id": "c-P4-L5-2",
   "lessonId": "P4-L5",
   "type": "cloze",
   "source": "cloze",
   "prompt": "`XML integração` → _____ (**executável** com passo a passo).",
   "options": [
    "Certificado:",
    "baixar a integração",
    "certificado digital do cliente",
    "não busca as notas"
   ],
   "answer": 1,
   "explanation": "A resposta está no texto da lição: \"`XML integração` → baixar a integração (executável com passo a passo).\""
  },
  {
   "id": "c-P4-L6-1",
   "lessonId": "P4-L6",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ **botão verde com cifrão** (canto direito) → **detalhes do cliente** (a \"camada consultiva\").",
   "options": [
    "Como abrir:",
    "Adicionar clientes ao monitoramento (Central do XML):",
    "Certificado:",
    "certificado digital do cliente"
   ],
   "answer": 0,
   "explanation": "A resposta está no texto da lição: \"Como abrir: botão verde com cifrão (canto direito) → detalhes do cliente (a \"camada consultiva\").\""
  },
  {
   "id": "c-P4-L6-2",
   "lessonId": "P4-L6",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ **XMLs baixados**, **receita bruta**, **custos de entrada**, **lucro bruto**; gráfico de receita bruta × custo de entrada; **composição dos custos** (mercadorias, serviços de terceiros e fretes); **top 5 fornecedores de produtos** e **top 5 prestadores**; **mix de receita** (produtos × serviços), **ticket médio geral** e distribuição da receita.",
   "options": [
    "Certificado:",
    "Resumo financeiro:",
    "certificado digital do cliente",
    "não busca as notas"
   ],
   "answer": 1,
   "explanation": "A resposta está no texto da lição: \"Resumo financeiro: XMLs baixados, receita bruta, custos de entrada, lucro bruto; gráfico de receita bruta × custo de entrada; composição dos custos (mercadorias, serviços de terceiros e fretes); top 5 fornecedores de produtos e top 5 prestadores; mix de receita (produtos × serviços), ticket médio geral e distribuição da receita.\""
  },
  {
   "id": "c-P4-L7-1",
   "lessonId": "P4-L7",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ notas de **saída e entrada**, **lucro bruto de produto** (e gráfico), **vendas × compras**, **produtos mais vendidos**, **maiores clientes**, **maiores fornecedores**, **itens mais comprados**.",
   "options": [
    "Mostra:",
    "Adicionar clientes ao monitoramento (Central do XML):",
    "Certificado:",
    "certificado digital do cliente"
   ],
   "answer": 0,
   "explanation": "A resposta está no texto da lição: \"Mostra: notas de saída e entrada, lucro bruto de produto (e gráfico), vendas × compras, produtos mais vendidos, maiores clientes, maiores fornecedores, itens mais comprados.\""
  },
  {
   "id": "c-P4-L8-1",
   "lessonId": "P4-L8",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ notas **prestadas e tomadas**, **retenções sofridas e efetuadas**, **saldo líquido de serviços** (gráfico prestadas × tomadas).",
   "options": [
    "Mostra:",
    "Adicionar clientes ao monitoramento (Central do XML):",
    "Certificado:",
    "certificado digital do cliente"
   ],
   "answer": 0,
   "explanation": "A resposta está no texto da lição: \"Mostra: notas prestadas e tomadas, retenções sofridas e efetuadas, saldo líquido de serviços (gráfico prestadas × tomadas).\""
  },
  {
   "id": "c-P4-L8-2",
   "lessonId": "P4-L8",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ receita por tomador, **concentração de receita**, evolução por tomador.",
   "options": [
    "Certificado:",
    "Tomadores:",
    "certificado digital do cliente",
    "não busca as notas"
   ],
   "answer": 1,
   "explanation": "A resposta está no texto da lição: \"Tomadores: receita por tomador, concentração de receita, evolução por tomador.\""
  },
  {
   "id": "c-P4-L9-1",
   "lessonId": "P4-L9",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ mesmo modelo da tela de Notas Fiscais: **exportar para planilha, baixar o lote, etiquetar, manifestar, baixar PDF/XML**.",
   "options": [
    "Notas fiscais (do cliente):",
    "Adicionar clientes ao monitoramento (Central do XML):",
    "Certificado:",
    "certificado digital do cliente"
   ],
   "answer": 0,
   "explanation": "A resposta está no texto da lição: \"Notas fiscais (do cliente): mesmo modelo da tela de Notas Fiscais: exportar para planilha, baixar o lote, etiquetar, manifestar, baixar PDF/XML.\""
  },
  {
   "id": "c-P4-L9-2",
   "lessonId": "P4-L9",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ **apuração completa por tributo**: **ICMS**, **ISS**, **PIS e COFINS** apurados, calculados a partir das notas de **entrada e saída**; **retenções na fonte sofridas pelo emitente**; **evolução da carga tributária total** (gráfico) e **carga por categoria** (produtos × serviços).",
   "options": [
    "Certificado:",
    "Fiscal detalhado:",
    "certificado digital do cliente",
    "não busca as notas"
   ],
   "answer": 1,
   "explanation": "A resposta está no texto da lição: \"Fiscal detalhado: apuração completa por tributo: ICMS, ISS, PIS e COFINS apurados, calculados a partir das notas de entrada e saída; retenções na fonte sofridas pelo emitente; evolução da carga tributária total (gráfico) e carga por categoria (produtos × serviços).\""
  },
  {
   "id": "c-P4-L10-1",
   "lessonId": "P4-L10",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ notas de **entrada** e notas de **serviços tomadas**.",
   "options": [
    "Usa:",
    "Adicionar clientes ao monitoramento (Central do XML):",
    "Certificado:",
    "certificado digital do cliente"
   ],
   "answer": 0,
   "explanation": "A resposta está no texto da lição: \"Usa: notas de entrada e notas de serviços tomadas.\""
  },
  {
   "id": "c-P4-L10-2",
   "lessonId": "P4-L10",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ **compras** e **ticket médio por nota**; **fornecedores que não geram crédito**; **evolução de compras**; **notas tomadas**; **prestadores sem crédito**; **evolução dos custos com serviços**; **top 10 maiores fornecedores** e **lista completa**.",
   "options": [
    "Certificado:",
    "Mostra:",
    "certificado digital do cliente",
    "não busca as notas"
   ],
   "answer": 1,
   "explanation": "A resposta está no texto da lição: \"Mostra: compras e ticket médio por nota; fornecedores que não geram crédito; evolução de compras; notas tomadas; prestadores sem crédito; evolução dos custos com serviços; top 10 maiores fornecedores e lista completa.\""
  },
  {
   "id": "c-P4-L11-1",
   "lessonId": "P4-L11",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ ajuda a ver **o melhor cenário nos próximos anos** para o **Simples Híbrido**.",
   "options": [
    "Simulador (`gerar nova análise > Simular cenários`):",
    "Adicionar clientes ao monitoramento (Central do XML):",
    "Certificado:",
    "certificado digital do cliente"
   ],
   "answer": 0,
   "explanation": "A resposta está no texto da lição: \"Simulador (`gerar nova análise > Simular cenários`): ajuda a ver o melhor cenário nos próximos anos para o Simples Híbrido.\""
  },
  {
   "id": "c-P4-L11-2",
   "lessonId": "P4-L11",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ receita bruta, compras totais, compras com e sem crédito, **vendas B2B**, recomendação do **Insight**.",
   "options": [
    "Certificado:",
    "Dados:",
    "certificado digital do cliente",
    "não busca as notas"
   ],
   "answer": 1,
   "explanation": "A resposta está no texto da lição: \"Dados: receita bruta, compras totais, compras com e sem crédito, vendas B2B, recomendação do Insight.\""
  },
  {
   "id": "c-P5-L1-1",
   "lessonId": "P5-L1",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ **dashboard** (alimentado com o uso) e configurações de **departamentos, carteira de clientes e histórico de ações**.",
   "options": [
    "Mostra:",
    "dashboard",
    "departamentos, carteira de clientes e histórico de ações",
    "Departamentos:"
   ],
   "answer": 0,
   "explanation": "A resposta está no texto da lição: \"Mostra: dashboard (alimentado com o uso) e configurações de departamentos, carteira de clientes e histórico de ações.\""
  },
  {
   "id": "c-P5-L1-2",
   "lessonId": "P5-L1",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ há **padrões** e dá para **criar**; defina **cor, gestor e colaboradores**; **adicionar departamento** → **salvar**.",
   "options": [
    "dashboard",
    "Departamentos:",
    "departamentos, carteira de clientes e histórico de ações",
    "padrões"
   ],
   "answer": 1,
   "explanation": "A resposta está no texto da lição: \"Departamentos: há padrões e dá para criar; defina cor, gestor e colaboradores; adicionar departamento → salvar.\""
  },
  {
   "id": "c-P5-L2-1",
   "lessonId": "P5-L2",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ **processos pré-configurados** (rotinas de obrigações; exemplo: **EFD-Reinf**). Faltou um? **Importar modelo**. Quem usa planilha: **Utilizar planilha** (baixe o modelo, preencha, selecione, **gere os modelos**). Processos **mensais** ou **eventuais**.",
   "options": [
    "O que são:",
    "Mostra:",
    "dashboard",
    "departamentos, carteira de clientes e histórico de ações"
   ],
   "answer": 0,
   "explanation": "A resposta está no texto da lição: \"O que são: processos pré-configurados (rotinas de obrigações; exemplo: EFD-Reinf). Faltou um? Importar modelo. Quem usa planilha: Utilizar planilha (baixe o modelo, preencha, selecione, gere os modelos). Processos mensais ou eventuais.\""
  },
  {
   "id": "c-P5-L2-2",
   "lessonId": "P5-L2",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____",
   "options": [
    "dashboard",
    "Abas de edição do processo:",
    "departamentos, carteira de clientes e histórico de ações",
    "Departamentos:"
   ],
   "answer": 1,
   "explanation": "A resposta está no texto da lição: \"Abas de edição do processo:\""
  },
  {
   "id": "c-P5-L3-1",
   "lessonId": "P5-L3",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ botão **+** (canto direito): **manualmente**, **usando um modelo** (escolhe cliente + modelo) ou **com inteligência artificial** (descreve; continua editável).",
   "options": [
    "Criar processo individual/eventual:",
    "dashboard",
    "departamentos, carteira de clientes e histórico de ações",
    "Departamentos:"
   ],
   "answer": 0,
   "explanation": "A resposta está no texto da lição: \"Criar processo individual/eventual: botão + (canto direito): manualmente, usando um modelo (escolhe cliente + modelo) ou com inteligência artificial (descreve; continua editável).\""
  },
  {
   "id": "c-P5-L3-2",
   "lessonId": "P5-L3",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ clique no **dia**; mude a situação: **concluir, a fazer, em progresso, dispensar**.",
   "options": [
    "departamentos, carteira de clientes e histórico de ações",
    "Tarefas no calendário:",
    "Departamentos:",
    "padrões"
   ],
   "answer": 1,
   "explanation": "A resposta está no texto da lição: \"Tarefas no calendário: clique no dia; mude a situação: concluir, a fazer, em progresso, dispensar.\""
  },
  {
   "id": "c-P5-L4-1",
   "lessonId": "P5-L4",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ gerencie, edite ou crie; **Criar formulário**: **manualmente** ou **com IA**. Preencha **departamento e responsáveis** (a solicitação chega ao lugar certo e o responsável é **notificado**). **Importar modelo**: formulários prontos para liberar aos clientes.",
   "options": [
    "Formulários de solicitação:",
    "Mostra:",
    "dashboard",
    "departamentos, carteira de clientes e histórico de ações"
   ],
   "answer": 0,
   "explanation": "A resposta está no texto da lição: \"Formulários de solicitação: gerencie, edite ou crie; Criar formulário: manualmente ou com IA. Preencha departamento e responsáveis (a solicitação chega ao lugar certo e o responsável é notificado). Importar modelo: formulários prontos para liberar aos clientes.\""
  },
  {
   "id": "c-P5-L4-2",
   "lessonId": "P5-L4",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ o cliente escolhe o **serviço** e preenche **sem entrar no aplicativo**. Para um serviço específico, selecione o formulário e **Copiar link**.",
   "options": [
    "dashboard",
    "Copiar link:",
    "departamentos, carteira de clientes e histórico de ações",
    "Departamentos:"
   ],
   "answer": 1,
   "explanation": "A resposta está no texto da lição: \"Copiar link: o cliente escolhe o serviço e preenche sem entrar no aplicativo. Para um serviço específico, selecione o formulário e Copiar link.\""
  },
  {
   "id": "c-P6-L1-1",
   "lessonId": "P6-L1",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ **armazenamento usado**, **total de itens**, **últimos arquivos enviados pelo WhatsApp**, **pastas favoritas**, **últimos arquivos acessados**.",
   "options": [
    "Dashboard:",
    "armazenamento usado",
    "total de itens",
    "últimos arquivos enviados pelo WhatsApp"
   ],
   "answer": 0,
   "explanation": "A resposta está no texto da lição: \"Dashboard: armazenamento usado, total de itens, últimos arquivos enviados pelo WhatsApp, pastas favoritas, últimos arquivos acessados.\""
  },
  {
   "id": "c-P6-L1-2",
   "lessonId": "P6-L1",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ arquivos de acesso rápido. **Novo**: **criar pasta** ou **importar arquivo**.",
   "options": [
    "armazenamento usado",
    "Área de trabalho:",
    "total de itens",
    "últimos arquivos enviados pelo WhatsApp"
   ],
   "answer": 1,
   "explanation": "A resposta está no texto da lição: \"Área de trabalho: arquivos de acesso rápido. Novo: criar pasta ou importar arquivo.\""
  },
  {
   "id": "c-P7-L1-1",
   "lessonId": "P7-L1",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ `Personalizar o app` → informações do escritório (**logo, cores e marca**).",
   "options": [
    "Personalizar o app:",
    "logo, cores e marca",
    "Meus clientes:",
    "integrados"
   ],
   "answer": 0,
   "explanation": "A resposta está no texto da lição: \"Personalizar o app: `Personalizar o app` → informações do escritório (logo, cores e marca).\""
  },
  {
   "id": "c-P7-L1-2",
   "lessonId": "P7-L1",
   "type": "cloze",
   "source": "cloze",
   "prompt": "_____ mostra **integrados**, com **App Hub Mais** e **não integrados**. Integrar: `Ações em lote > habilitar o acesso`.",
   "options": [
    "logo, cores e marca",
    "Meus clientes:",
    "integrados",
    "App Hub Mais"
   ],
   "answer": 1,
   "explanation": "A resposta está no texto da lição: \"Meus clientes: mostra integrados, com App Hub Mais e não integrados. Integrar: `Ações em lote > habilitar o acesso`.\""
  }
 ],
 "config": {
  "produto": "Hubstrom",
  "niveis": [
   {
    "nome": "Estagiário(a)",
    "xp": 0
   },
   {
    "nome": "Assistente",
    "xp": 150
   },
   {
    "nome": "Analista",
    "xp": 400
   },
   {
    "nome": "Especialista",
    "xp": 900
   },
   {
    "nome": "Mestre Hubstrom",
    "xp": 1800
   }
  ]
 }
};
root.CONTEUDO_ACADEMIA = CONTEUDO_ACADEMIA;
if (typeof module !== 'undefined' && module.exports) module.exports = { CONTEUDO_ACADEMIA };
})(typeof window !== 'undefined' ? window : globalThis);
