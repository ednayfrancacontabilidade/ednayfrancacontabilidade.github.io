# Academia Hubstrom

Treinamento interno gamificado do sistema Hubstrom: trilha de 7 módulos com 36 lições, micro-pausas, mini-quizzes, chefões por módulo, cartões de revisão (caixas de Leitner), desafio diário e consulta rápida com busca tolerante a acentos e erros de digitação (aperte **Shift**, **/** ou **Ctrl+K**).

Funciona 100% no navegador: sem backend, sem login, sem build. O progresso fica no `localStorage` e pode ser exportado/importado em JSON pelo Perfil.

## Rodar

Abra `academia/index.html` direto no navegador (funciona via `file://`) ou sirva o repositório com qualquer servidor estático.

## Atualizar conteúdo

1. Edite o `hubstrom.md` (fonte única de verdade — seção 10 = lições, 12 = glossário, 13 = banco de perguntas).
2. Rode:

```
node scripts/gerar-conteudo.js C:/efc/hubstrom.md
```

3. O script regenera `academia/conteudo.js` e **valida antes de deixar escrever**: 36 lições, contagem por módulo, nenhuma lição sem título/seção, toda lição com pelo menos 1 pergunta (banco + lacunas geradas), perguntas bem-formadas e glossário presente.
4. Commit + push — o GitHub Pages publica sozinho.

As perguntas de lacuna (cloze) nascem dos **termos em negrito** das lições; itens "A confirmar" e trechos com 💲 (preços/limites/prazos) **nunca** geram perguntas.

## Estrutura

```
academia/
  index.html        página da Academia
  academia.js      app: trilha, lições, quizzes, Leitner, busca, XP, perfil
  conteudo.js      conteúdo GERADO — não editar à mão
scripts/
  gerar-conteudo.js  parser do hubstrom.md (Node puro, zero dependências)
C:/efc/hubstrom.md  fonte da verdade (fora do repositório)
```

## Regras de conteúdo (herdadas do hubstrom.md)

- Não inventar: sem fonte, mostra-se "Não consta nos vídeos".
- Itens "A confirmar" ficam em bloco recolhível "⚠️ Conferir no sistema" e nunca viram quiz.
- Preços, limites e prazos ganham selo "💲 Conferir com o Hubstrom".
- Grafia do produto configurável em `conteudo.js → config.produto` (padrão: Hubstrom).

## Reportar divergências

Cada seção de lição tem o botão "⚠️ Isso está diferente no sistema". Os relatórios ficam no navegador e o Perfil exporta tudo em `.md` (referenciando lição e seção) para você corrigir o `hubstrom.md` e rodar o gerador de novo.

## Progresso e gamificação

- XP: +5 seção lida · +10/+5 pausa · +50 lição concluída (seções + mini-quiz ≥ 70%) · +150 chefão (≥ 80%) · +3 cartão acertado · +20 desafio diário.
- Níveis: Estagiário(a) → Assistente → Analista → Especialista → Mestre Hubstrom.
- Cartões de Leitner: errado volta à caixa 1 (volta amanhã); certo avança (revisão em 1, 3 e 7 dias).
- Sequência diária com 1 congelamento por semana (automático).
- Conquistas: 7 troféus de módulo + Detetive de Caminhos, Sem Erro, Maratona, Sequência de 7/30 dias, Consultor e Caçador de Dúvidas.

## Publicar

Push em `main` → deploy automático em https://ednayfrancacontabilidade.github.io/academia/
