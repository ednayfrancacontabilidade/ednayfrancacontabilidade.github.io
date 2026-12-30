# Ednay França Contabilidade — site institucional 2027

Site institucional da **Ednay França Contabilidade** (Ouro Preto, Olinda-PE · CNPJ `11.577.035/0001-04`), publicado em **https://ednayfrancacontabilidade.github.io/** a partir deste repositório público (`ednayfrancacontabilidade/ednayfrancacontabilidade.github.io`, GitHub Pages, sem build).

> **Aviso.** Conteúdo informativo e estimativo. Não é consultoria contábil individual. Regras de 2027 marcadas como *em conferência* só passam a ter valor público após validação da Ednay.

**Contato:** [@ednayfrancacontabilidade](https://instagram.com/ednayfrancacontabilidade) · (81) 98447-4821 · WhatsApp: https://wa.me/5581984474821

---

## O que já está no ar

| Item | Situação |
|---|---|
| Identidade 2027 com **Elminho animado** (Lotties, sem PNG estático) | ✅ na marca e no rodapé |
| Fontes da identidade hospedadas no próprio site (`assets/fonts/`) | ✅ Bricolage Grotesque (títulos) + Atkinson Hyperlegible Next (texto), sem CDN |
| **Pages CMS** (`.pages.yml`) | ✅ 18 entradas editáveis, `media` (`midia/imagens`, `midia/documentos`) e 3 ações: `testar.yml`, `conferir-vigencias.yml`, `conferir-pendencias.yml` |
| Conteúdo real já cadastrado pela Ednay via CMS | ✅ 3 posts do Instagram (`conteudo/instagram.json`) e par de fontes `editorial` (`conteudo/tema.json`) |
| **Raio-X 2027** (`/raiox/`) | ✅ 5 perguntas, 1 por tela no celular e ficha fixa no desktop; calcula a partir de `conteudo/regras/*.json` e marca regras 2027 como *em conferência*; eventos `raiox_*` ligados a `core/medicao.js` |
| **Calendário 2027 + Comparador MEI × ME** (`/2027/`) | ✅ seletor de perfil (**MEI** / **Simples Nacional** / **Lucro Presumido**), 12 meses no desktop e lista “o que vence primeiro” no celular, download `.ics`, CEP/endereço e bases oficiais; regras 2027 em conferência |
| Regras fiscais editáveis (`conteudo/regras/`) | ✅ 6 arquivos: 2026 de DAS MEI, checklist e MEI→ME `validado`; as 3 de 2027 `pendente_validacao` (só a Ednay muda para `validado`) |
| Testes das ferramentas | ✅ `node ferramentas/*/teste.js` — 3 suítes verdes |

### Raio-X 2027 (`/raiox/`)
Perguntas, opções e textos editáveis em `conteudo/raiox.json` (entrada **Raio-X 2027** no Pages CMS). Nenhum valor fiscal é digitado no código: teto, DAS e prazos vêm de `conteudo/regras/*.json`. O resumo de WhatsApp é mostrado antes do envio e nunca pede CPF, senha gov.br ou documentos.

### Calendário 2027 (`/2027/`)
Prazos documentados pelo escritório (DAS dia 20 nos 12 meses + DASN-SIMEI em janeiro como lembrete sem dia fixo), editáveis em `conteudo/calendario.json` (**Calendário 2027** no CMS, com campos `perfis`, `tipo` Prazo/Lembrete e `obrigacoes`). O comparador MEI × ME lê `conteudo/regras/*.json`. O CEP usa ViaCEP e a atividade usa bases oficiais locais (ocupações MEI do Portal do Empreendedor e CNAE 2.3 do IBGE/CONCLA).

> Nota: a **Agenda Tributária 2027 da Receita Federal** ainda não publicou seus itens; por isso o calendário não inventa outras datas, e os perfis **Simples Nacional** e **Lucro Presumido** exibem aviso *em conferência* até a Ednay cadastrar as obrigações confirmadas.

---

## Estrutura

```
index.html                 home editorial (desktop) + app (mobile)
raiox/                     questionário Raio-X 2027 (index.html, raiox.js, raiox.css)
2027/                      calendário + comparador MEI × ME (index.html, calendario.js, calendario.css)
core/                      estilo.css, cms-*.js, medicao.js, teto.js, instagram-widget.js, app.js
conteudo/                  JSON editáveis no Pages CMS (home, menu, bio, faq, raiox, calendario, regras/*…)
ferramentas/               cálculo e testes do DAS MEI, MEI→ME e checklist
midia/                     imagens e documentos servidos pelo Pages CMS
assets/fonts/              woff2 hospedados (Bricolage Grotesque + Atkinson Hyperlegible Next)
.pages.yml                 configuração do Pages CMS (18 entradas + media + 3 actions)
scripts/                   conferir-pendencias.mjs, conferir-vigencias.mjs
```

## Rodar localmente e testar

```powershell
# servidor local do site ( porta 4180 )
node C:\Users\Micro\AppData\Local\Temp\opencode\mobileqa\servidor-efc-local.mjs

# testes das ferramentas
node ferramentas\das-mei\teste.js
node ferramentas\mei-para-me\teste.js
node ferramentas\checklist-mei\teste.js
```

As ações do CMS também podem ser rodadas na raiz do repositório:

```powershell
node scripts\conferir-pendencias.mjs
node scripts\conferir-vigencias.mjs
```

## Publicação

Cada push em `main` publica automaticamente no GitHub Pages (`https://ednayfrancacontabilidade.github.io/`). Conteúdo editado no **Pages CMS** gera commit no próprio repositório e deploy automático, sem precisar de build.

## Dados e decisões ainda pendentes da Ednay

- **CRC e categoria** (publicado no rodapé/bio apenas o CNPJ `11.577.035/0001-04`, com ressalva NBC PG 01 item 4 alínea r).
- **Validação das 3 regras de 2027** (`checklist-mei-2027.json`, `das-mei-2027.json`, `mei-para-me-2027.json`) — hoje `pendente_validacao` e exibidas como *em conferência*.
- **ID público do GoatCounter/Umami** em `conteudo/medicao.json` para ativar as métricas (`core/medicao.js` já pronto e desligado).
- **Fotos e história reais** para a seção “Quem é a Ednay” e **10 perguntas reais do WhatsApp** para o FAQ.
- **Datas oficiais da Agenda Tributária 2027** e obrigações confirmadas para os perfis Simples Nacional e Lucro Presumido.
- **Decisão sobre domínio `.com.br`, Academia e marca EFCIX**, e migração para Astro sem quebrar Pages CMS nem URLs atuais.

## Próximos passos

1. Preencher os dados pendentes acima via Pages CMS (sem inventar dados fiscais, CRC, depoimentos, fotos ou endereços).
2. Validar as 3 regras de 2027 e ativar a medição.
3. Avaliar a migração para Astro + fotos/história reais + QR Code no Raio-X + validação com 5 pessoas reais no celular.
